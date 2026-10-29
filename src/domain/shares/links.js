import { isIP } from "node:net";
import QRCode from "qrcode";

function isPlainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function normalizeString(value) {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();
  return trimmed ? trimmed : null;
}

function normalizeStringArray(value) {
  if (typeof value === "string") {
    return normalizeString(value) ? [normalizeString(value)] : [];
  }

  if (!Array.isArray(value)) {
    return [];
  }

  return value.map((item) => normalizeString(item)).filter(Boolean);
}

function uniqueStrings(values) {
  return [...new Set(values.filter(Boolean).map((item) => String(item)))];
}

function parseJsonBlock(value) {
  const text = normalizeString(value);
  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function extractEmbeddedJsonBlock(scriptBody, marker) {
  const body = String(scriptBody || "");
  const pattern = new RegExp(`<<'${marker}'\\r?\\n([\\s\\S]*?)\\r?\\n${marker}`);
  const match = body.match(pattern);
  return match ? parseJsonBlock(match[1]) : null;
}

function getNodeDisplayName(node) {
  return (
    normalizeString(node?.name) ??
    normalizeString(node?.hostname) ??
    normalizeString(node?.facts?.hostname) ??
    normalizeString(node?.id) ??
    "未知节点"
  );
}

function getNodeProvider(node) {
  return normalizeString(node?.labels?.provider) ?? null;
}

function getNodeRegion(node) {
  return normalizeString(node?.labels?.region) ?? null;
}

function resolveEndpointHost(node) {
  return (
    normalizeString(node?.facts?.public_ipv4) ??
    normalizeString(node?.facts?.public_ipv6) ??
    normalizeString(node?.facts?.private_ipv4) ??
    null
  );
}

function formatUriHost(host) {
  const normalized = normalizeString(host);
  if (!normalized) {
    return null;
  }

  return isIP(normalized) === 6 ? `[${normalized}]` : normalized;
}

function resolveRequestOrigin(url) {
  return normalizeString(`${url.protocol}//${url.host}`) ?? "";
}

function cleanBaseUrl(baseUrl, normalizeBaseUrl) {
  const normalized = normalizeString(baseUrl);
  if (!normalized) {
    return "";
  }

  return typeof normalizeBaseUrl === "function"
    ? normalizeBaseUrl(normalized)
    : normalized.replace(/\/+$/, "");
}

function getPrimaryInbound(renderedConfig) {
  const inbounds = Array.isArray(renderedConfig?.inbounds) ? renderedConfig.inbounds : [];
  return isPlainObject(inbounds[0]) ? inbounds[0] : null;
}

function inferSecurity(inbound, profile) {
  if (inbound?.tls?.reality?.enabled) {
    return "reality";
  }

  if (inbound?.tls?.enabled) {
    return "tls";
  }

  return normalizeString(profile?.security)?.toLowerCase() ?? "none";
}

function inferTransport(inbound, profile) {
  return (
    normalizeString(inbound?.transport?.type)?.toLowerCase() ??
    normalizeString(profile?.transport)?.toLowerCase() ??
    "tcp"
  );
}

function inferTlsServerName(inbound, profile) {
  return normalizeString(inbound?.tls?.server_name) ?? normalizeString(profile?.server_name) ?? null;
}

function inferAlpn(inbound) {
  const values = Array.isArray(inbound?.tls?.alpn) ? inbound.tls.alpn : [];
  return uniqueStrings(values.map((item) => normalizeString(item)).filter(Boolean));
}

function inferProfileRealityBlock(profile) {
  const template = isPlainObject(profile?.template) ? profile.template : {};
  return isPlainObject(template.reality) ? template.reality : {};
}

function inferRealityBlock(inbound, profile = null) {
  const inboundReality = isPlainObject(inbound?.tls?.reality) ? inbound.tls.reality : {};
  const profileReality = inferProfileRealityBlock(profile);

  return {
    ...profileReality,
    ...inboundReality,
    public_key:
      normalizeString(inboundReality.public_key) ??
      normalizeString(profileReality.public_key) ??
      null,
    client_fingerprint:
      normalizeString(inboundReality.client_fingerprint) ??
      normalizeString(profileReality.client_fingerprint) ??
      null,
  };
}

function findProfileById(profiles, profileId) {
  const normalizedProfileId = normalizeString(profileId);
  if (!normalizedProfileId) {
    return null;
  }

  return (
    (Array.isArray(profiles) ? profiles : []).find(
      (profile) => normalizeString(profile?.id) === normalizedProfileId,
    ) ?? null
  );
}

function inferTransportBlock(inbound) {
  return isPlainObject(inbound?.transport) ? inbound.transport : {};
}

function inferRenderedUser(inbound, manifestUser, protocol) {
  const users = Array.isArray(inbound?.users) ? inbound.users.filter(isPlainObject) : [];
  if (protocol === "hysteria2") {
    const expectedPassword = normalizeString(manifestUser?.credential?.password);
    if (!expectedPassword) {
      return null;
    }
    return (
      users.find((user) => normalizeString(user?.password) === expectedPassword) || null
    );
  }

  const expectedUuid = normalizeString(manifestUser?.credential?.uuid);
  if (!expectedUuid) {
    return null;
  }

  const expectedAlterId =
    protocol === "vmess" &&
    Number.isInteger(Number(manifestUser?.credential?.alter_id)) &&
    Number(manifestUser.credential.alter_id) >= 0
      ? Number(manifestUser.credential.alter_id)
      : 0;

  return (
    users.find((user) => {
      if (normalizeString(user?.uuid) !== expectedUuid) {
        return false;
      }

      if (protocol !== "vmess") {
        return true;
      }

      const alterId =
        Number.isInteger(Number(user?.alterId)) && Number(user.alterId) >= 0
          ? Number(user.alterId)
          : 0;
      return alterId === expectedAlterId;
    }) || null
  );
}

function findManifestUser(manifest, accessUserId) {
  const items = Array.isArray(manifest?.access_users) ? manifest.access_users : [];
  return items.find((item) => item?.id === accessUserId) || null;
}

function buildTargetLabel(nodeName, protocol, security, transport) {
  return `${nodeName} / ${String(protocol || "vless").toUpperCase()} ${String(
    security || "none",
  ).toUpperCase()} ${String(transport || "tcp").toUpperCase()}`;
}

function buildSubscriptionContent(targets, nodeId = null) {
  const relevantTargets = nodeId
    ? targets.filter((target) => target.node_id === nodeId)
    : targets;

  return relevantTargets
    .map((target) => normalizeString(target?.share_url))
    .filter(Boolean)
    .join("\n");
}

function buildBase64SubscriptionContent(targets, nodeId = null) {
  const content = buildSubscriptionContent(targets, nodeId);
  return Buffer.from(content ? `${content}\n` : "", "utf8").toString("base64");
}

function yamlScalar(value) {
  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }
  if (value === null) {
    return "null";
  }
  return JSON.stringify(String(value));
}

function serializeYaml(value, indent = 0) {
  const prefix = " ".repeat(indent);
  if (Array.isArray(value)) {
    if (value.length === 0) return `${prefix}[]`;
    return value
      .map((item) =>
        isPlainObject(item) || Array.isArray(item)
          ? `${prefix}-\n${serializeYaml(item, indent + 2)}`
          : `${prefix}- ${yamlScalar(item)}`,
      )
      .join("\n");
  }
  if (isPlainObject(value)) {
    const entries = Object.entries(value).filter(([, item]) => item !== undefined);
    if (entries.length === 0) return `${prefix}{}`;
    return entries
      .map(([key, item]) =>
        isPlainObject(item) || Array.isArray(item)
          ? `${prefix}${key}:\n${serializeYaml(item, indent + 2)}`
          : `${prefix}${key}: ${yamlScalar(item)}`,
      )
      .join("\n");
  }
  return `${prefix}${yamlScalar(value)}`;
}

function decodeVmessPayload(link) {
  try {
    const encoded = link.slice("vmess://".length).trim();
    return JSON.parse(Buffer.from(encoded, "base64").toString("utf8"));
  } catch {
    return null;
  }
}

function applyClashTransport(proxy, params) {
  const network = normalizeString(params.get("type"))?.toLowerCase() ?? "tcp";
  proxy.network = network;
  const host = normalizeString(params.get("host"));
  const transportPath = normalizeString(params.get("path"));

  if (network === "ws") {
    proxy["ws-opts"] = {
      ...(transportPath ? { path: transportPath } : {}),
      ...(host ? { headers: { Host: host } } : {}),
    };
  } else if (network === "grpc") {
    const serviceName = normalizeString(params.get("serviceName"));
    if (serviceName) proxy["grpc-opts"] = { "grpc-service-name": serviceName };
  } else if (network === "http" && (transportPath || host)) {
    proxy["h2-opts"] = {
      ...(transportPath ? { path: transportPath } : {}),
      ...(host ? { host: [host] } : {}),
    };
  }
}

function buildClashProxy(target) {
  const link = normalizeString(target?.share_url);
  if (!link) return null;

  if (link.startsWith("vmess://")) {
    const payload = decodeVmessPayload(link);
    const port = Number(payload?.port);
    if (!payload?.add || !payload?.id || !Number.isInteger(port) || port < 1) return null;
    const proxy = {
      name: normalizeString(payload.ps) ?? normalizeString(target?.label) ?? "VMess",
      type: "vmess",
      server: payload.add,
      port,
      uuid: payload.id,
      alterId: Number(payload.aid) || 0,
      cipher: normalizeString(payload.scy) ?? "auto",
      udp: true,
      network: normalizeString(payload.net) ?? "tcp",
    };
    if (payload.tls === "tls") proxy.tls = true;
    if (normalizeString(payload.sni)) proxy.servername = payload.sni;
    if (proxy.network === "ws") {
      proxy["ws-opts"] = {
        ...(normalizeString(payload.path) ? { path: payload.path } : {}),
        ...(normalizeString(payload.host) ? { headers: { Host: payload.host } } : {}),
      };
    }
    return proxy;
  }

  let parsed;
  try {
    parsed = new URL(link);
  } catch {
    return null;
  }
  const port = Number(parsed.port);
  const name = decodeURIComponent(parsed.hash.replace(/^#/, "")) || normalizeString(target?.label) || "Proxy";
  if (!parsed.hostname || !Number.isInteger(port) || port < 1) return null;

  if (parsed.protocol === "vless:") {
    const uuid = decodeURIComponent(parsed.username);
    if (!uuid) return null;
    const security = normalizeString(parsed.searchParams.get("security"))?.toLowerCase() ?? "none";
    const proxy = {
      name,
      type: "vless",
      server: parsed.hostname,
      port,
      uuid,
      udp: true,
    };
    applyClashTransport(proxy, parsed.searchParams);
    const flow = normalizeString(parsed.searchParams.get("flow"));
    if (flow) proxy.flow = flow;
    if (security !== "none") {
      proxy.tls = true;
      const servername = normalizeString(parsed.searchParams.get("sni"));
      if (servername) proxy.servername = servername;
    }
    if (security === "reality") {
      const publicKey = normalizeString(parsed.searchParams.get("pbk"));
      if (!publicKey) return null;
      proxy["reality-opts"] = {
        "public-key": publicKey,
        ...(normalizeString(parsed.searchParams.get("sid"))
          ? { "short-id": parsed.searchParams.get("sid") }
          : {}),
      };
      const fingerprint = normalizeString(parsed.searchParams.get("fp"));
      if (fingerprint) proxy["client-fingerprint"] = fingerprint;
    }
    return proxy;
  }

  if (parsed.protocol === "hysteria2:") {
    const password = decodeURIComponent(parsed.username);
    if (!password) return null;
    const proxy = {
      name,
      type: "hysteria2",
      server: parsed.hostname,
      port,
      password,
      udp: true,
    };
    const sni = normalizeString(parsed.searchParams.get("sni"));
    if (sni) proxy.sni = sni;
    const obfs = normalizeString(parsed.searchParams.get("obfs"));
    const obfsPassword = normalizeString(parsed.searchParams.get("obfs-password"));
    if (obfs) proxy.obfs = obfs;
    if (obfsPassword) proxy["obfs-password"] = obfsPassword;
    return proxy;
  }

  return null;
}

function buildClashSubscriptionContent(targets, nodeId = null) {
  const relevantTargets = nodeId
    ? targets.filter((target) => target.node_id === nodeId)
    : targets;
  const proxies = relevantTargets.map(buildClashProxy).filter(Boolean);
  const groupName = "Airport";
  return `${serializeYaml({
    "mixed-port": 7890,
    "allow-lan": false,
    mode: "rule",
    "log-level": "info",
    proxies,
    "proxy-groups": [
      {
        name: groupName,
        type: "select",
        proxies: proxies.map((proxy) => proxy.name),
      },
    ],
    rules: [`MATCH,${groupName}`],
  })}\n`;
}

function resolveSubscriptionFormat(explicitFormat, userAgent = "") {
  const requested = normalizeString(explicitFormat)?.toLowerCase();
  if (["clash", "mihomo", "yaml", "yml"].includes(requested)) return "clash";
  if (["v2ray", "v2rayn", "v2rayng", "base64", "b64"].includes(requested)) return "base64";
  if (["links", "raw", "uri"].includes(requested)) return "links";
  if (/v2ray|v2rayn|v2rayng/i.test(String(userAgent || ""))) return "base64";
  return /clash|mihomo|clash-verge|clashx|stash/i.test(String(userAgent || ""))
    ? "clash"
    : "links";
}

function isDateOnlyValue(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(String(value || "").trim());
}

function isAccessUserExpired(accessUser, nowValue = Date.now()) {
  const expiresAt = normalizeString(accessUser?.expires_at);
  if (!expiresAt) {
    return false;
  }

  if (isDateOnlyValue(expiresAt)) {
    const today = new Date(nowValue).toISOString().slice(0, 10);
    return expiresAt < today;
  }

  const parsed = Date.parse(expiresAt);
  return Number.isFinite(parsed) ? parsed < nowValue : false;
}

function getAccessUserAvailabilityWarnings(accessUser, nowValue = Date.now()) {
  const warnings = [];
  const displayName = normalizeString(accessUser?.name) ?? normalizeString(accessUser?.id) ?? "当前接入用户";
  const status = normalizeString(accessUser?.status)?.toLowerCase() ?? "active";

  if (status !== "active") {
    warnings.push(`${displayName} 当前状态为 ${status}，公开订阅不会继续下发任何节点。`);
  }

  if (isAccessUserExpired(accessUser, nowValue)) {
    warnings.push(`${displayName} 已过期，公开订阅不会继续下发任何节点。`);
  }

  return warnings;
}

export function createSharesDomain(dependencies = {}) {
  const {
    clientPublicBaseUrl = "",
    platformPublicBaseUrl = "",
    normalizeBaseUrl = (value) => String(value || "").trim(),
    resolveTrafficRoute = null,
  } = dependencies;

  const snapshotCache = new Map();

  function resolvePublicBaseUrl(requestOrigin = "") {
    return (
      cleanBaseUrl(clientPublicBaseUrl, normalizeBaseUrl) ||
      cleanBaseUrl(platformPublicBaseUrl, normalizeBaseUrl) ||
      cleanBaseUrl(requestOrigin, normalizeBaseUrl)
    );
  }

  function buildAggregateSubscriptionUrl(token, options = {}) {
    const baseUrl = resolvePublicBaseUrl(options.requestOrigin);
    if (!baseUrl || !token) {
      return null;
    }

    const url = new URL(`/sub/${encodeURIComponent(token)}`, `${baseUrl}/`);
    if (options.format) url.searchParams.set("format", options.format);
    return url.toString();
  }

  function buildNodeSubscriptionUrl(token, nodeId, options = {}) {
    const baseUrl = resolvePublicBaseUrl(options.requestOrigin);
    if (!baseUrl || !token || !nodeId) {
      return null;
    }

    const url = new URL(`/sub/${encodeURIComponent(token)}`, `${baseUrl}/`);
    url.searchParams.set("node_id", nodeId);
    if (options.format) url.searchParams.set("format", options.format);
    return url.toString();
  }

  function extractSnapshotFromScriptBody(scriptBody) {
    const manifest = extractEmbeddedJsonBlock(scriptBody, "EOF_MANIFEST");
    const renderedConfig = extractEmbeddedJsonBlock(scriptBody, "EOF_CONFIG");
    const inbound = getPrimaryInbound(renderedConfig);
    return manifest && renderedConfig && inbound
      ? {
          manifest,
          rendered_config: renderedConfig,
          inbound,
        }
      : null;
  }

  function extractReleaseSnapshot(operation, target = null) {
    if (!operation?.id) {
      return null;
    }

    const cacheKey = `${operation.id}:${target?.node_id ?? "operation"}`;
    if (snapshotCache.has(cacheKey)) {
      return snapshotCache.get(cacheKey);
    }

    const snapshot =
      extractSnapshotFromScriptBody(target?.script_body) ??
      extractSnapshotFromScriptBody(operation.script_body);

    snapshotCache.set(cacheKey, snapshot);
    return snapshot;
  }

  function extractReleaseDeploymentSnapshot(release, nodeId) {
    const deployments = Array.isArray(release?.deployments) ? release.deployments : [];
    const deployment = deployments.find((item) => item?.node_id === nodeId) || null;
    const artifact = deployment?.artifacts?.sing_box;
    if (!artifact?.manifest || !artifact?.rendered_config) {
      return null;
    }

    const inbound = getPrimaryInbound(artifact.rendered_config);
    if (!inbound) {
      return null;
    }

    return {
      manifest: artifact.manifest,
      rendered_config: artifact.rendered_config,
      inbound,
    };
  }

  function findReleaseRoute(release, snapshot, nodeId) {
    const routes = Array.isArray(release?.routes)
      ? release.routes
      : Array.isArray(snapshot?.manifest?.routes)
        ? snapshot.manifest.routes
        : [];
    return routes.find((item) => item?.node_id === nodeId) || null;
  }

  function resolveDeploymentStatus(release, operation, nodeId) {
    const deployments = Array.isArray(release?.deployments) ? release.deployments : [];
    const deployment = deployments.find((item) => item?.node_id === nodeId) || null;
    if (deployment?.status) {
      return String(deployment.status).toLowerCase();
    }

    if (operation && Array.isArray(operation.targets)) {
      const target = operation.targets.find((item) => item?.node_id === nodeId) || null;
      if (target?.status) {
        return String(target.status).toLowerCase();
      }
    }

    return null;
  }

  function findLatestSuccessfulReleaseForNode(nodeId, releases, operationsById) {
    const candidates = [];

    for (const release of Array.isArray(releases) ? releases : []) {
      if (!release?.id || !Array.isArray(release.node_ids) || !release.node_ids.includes(nodeId)) {
        continue;
      }

      const operation = release.operation_id ? operationsById.get(release.operation_id) : null;
      const target =
        operation && Array.isArray(operation.targets)
          ? operation.targets.find(
              (item) => item?.node_id === nodeId && String(item?.status || "").toLowerCase() === "success",
            )
          : null;

      if (!target) {
        continue;
      }

      const sortTimestamp =
        Date.parse(target.finished_at || target.started_at || release.finished_at || release.created_at || "") ||
        0;

      candidates.push({
        release,
        operation,
        target,
        snapshot:
          extractReleaseDeploymentSnapshot(release, nodeId) ??
          extractReleaseSnapshot(operation, target),
        sort_timestamp: sortTimestamp,
      });
    }

    candidates.sort(
      (left, right) =>
        right.sort_timestamp - left.sort_timestamp ||
        String(right.release?.created_at || "").localeCompare(String(left.release?.created_at || "")),
    );

    return candidates[0] || null;
  }

  function buildVlessShareUrl(target) {
    const endpointHost = formatUriHost(target.endpoint_host);
    const endpointPort =
      Number.isInteger(Number(target.endpoint_port)) && Number(target.endpoint_port) > 0
        ? Number(target.endpoint_port)
        : null;
    const uuid = normalizeString(target.rendered_user?.uuid ?? target.manifest_user?.credential?.uuid);
    if (!endpointHost || !endpointPort || !uuid) {
      return null;
    }

    const params = new URLSearchParams();
    params.set("encryption", "none");
    params.set("type", target.transport);
    params.set("security", target.security);

    const serverName = inferTlsServerName(target.inbound, target.profile);
    if (serverName) {
      params.set("sni", serverName);
    }

    const flow = normalizeString(target.rendered_user?.flow ?? target.profile?.flow);
    if (flow) {
      params.set("flow", flow);
    }

    const alpn = inferAlpn(target.inbound);
    if (alpn.length > 0) {
      params.set("alpn", alpn.join(","));
    }

    const transport = inferTransportBlock(target.inbound);
    const transportHostList = normalizeStringArray(transport?.host).join(",");
    const transportHost =
      normalizeString(transport?.headers?.Host) ??
      normalizeString(transport?.headers?.host) ??
      (transportHostList || null);
    const transportPath = normalizeString(transport?.path);

    if (transportHost) {
      params.set("host", transportHost);
    }

    if (transportPath) {
      params.set("path", transportPath);
    }

    if (target.transport === "grpc") {
      const serviceName = normalizeString(transport?.service_name);
      if (serviceName) {
        params.set("serviceName", serviceName);
      }
    }

    if (target.security === "reality") {
      const reality = inferRealityBlock(target.inbound, target.profile);
      const publicKey = normalizeString(reality?.public_key);
      if (!publicKey) {
        return null;
      }

      params.set("pbk", publicKey);

      const shortId = normalizeStringArray(reality?.short_id)[0] ?? null;
      if (shortId) {
        params.set("sid", shortId);
      }

      const fingerprint = normalizeString(reality?.client_fingerprint);
      if (fingerprint) {
        params.set("fp", fingerprint);
      }
    }

    const query = params.toString();
    const label = encodeURIComponent(target.label);
    return `vless://${uuid}@${endpointHost}:${endpointPort}${query ? `?${query}` : ""}#${label}`;
  }

  function buildVmessShareUrl(target) {
    const endpointHost = normalizeString(target.endpoint_host);
    const endpointPort =
      Number.isInteger(Number(target.endpoint_port)) && Number(target.endpoint_port) > 0
        ? Number(target.endpoint_port)
        : null;
    const uuid = normalizeString(target.rendered_user?.uuid ?? target.manifest_user?.credential?.uuid);
    if (!endpointHost || !endpointPort || !uuid) {
      return null;
    }

    const transport = inferTransportBlock(target.inbound);
    const transportHostList = normalizeStringArray(transport?.host).join(",");
    const transportHost =
      normalizeString(transport?.headers?.Host) ??
      normalizeString(transport?.headers?.host) ??
      (transportHostList || null);
    const transportPath =
      normalizeString(transport?.service_name) ??
      normalizeString(transport?.path) ??
      "";
    const serverName = inferTlsServerName(target.inbound, target.profile) ?? "";
    const alpn = inferAlpn(target.inbound);
    const alterId =
      Number.isInteger(Number(target.rendered_user?.alterId ?? target.manifest_user?.credential?.alter_id))
        ? Number(target.rendered_user?.alterId ?? target.manifest_user?.credential?.alter_id)
        : 0;

    const payload = {
      v: "2",
      ps: target.label,
      add: endpointHost,
      port: String(endpointPort),
      id: uuid,
      aid: String(alterId),
      scy: "auto",
      net: target.transport,
      type: "none",
      host: transportHost,
      path: transportPath,
      tls: target.security === "tls" ? "tls" : "",
      sni: serverName,
      alpn: alpn.join(","),
    };

    return `vmess://${Buffer.from(JSON.stringify(payload)).toString("base64")}`;
  }

  function buildHysteria2ShareUrl(target) {
    const endpointHost = formatUriHost(target.endpoint_host);
    const endpointPort =
      Number.isInteger(Number(target.endpoint_port)) && Number(target.endpoint_port) > 0
        ? Number(target.endpoint_port)
        : null;
    const password = normalizeString(
      target.rendered_user?.password ?? target.manifest_user?.credential?.password,
    );
    if (!endpointHost || !endpointPort || !password) {
      return null;
    }

    const params = new URLSearchParams();
    const serverName = inferTlsServerName(target.inbound, target.profile);
    if (serverName) {
      params.set("sni", serverName);
    }

    const alpn = inferAlpn(target.inbound);
    if (alpn.length > 0) {
      params.set("alpn", alpn.join(","));
    }

    const obfs = isPlainObject(target.inbound?.obfs) ? target.inbound.obfs : null;
    if (normalizeString(obfs?.type)) {
      params.set("obfs", normalizeString(obfs.type));
    }
    if (normalizeString(obfs?.password)) {
      params.set("obfs-password", normalizeString(obfs.password));
    }

    const query = params.toString();
    const label = encodeURIComponent(target.label);
    return `hysteria2://${encodeURIComponent(password)}@${endpointHost}:${endpointPort}${query ? `?${query}` : ""}#${label}`;
  }

  async function buildQrSvg(value) {
    const normalized = normalizeString(value);
    if (!normalized) {
      return null;
    }

    return QRCode.toString(normalized, {
      type: "svg",
      errorCorrectionLevel: "M",
      margin: 1,
      width: 256,
    });
  }

  function findEffectiveUserTargets(input) {
    const {
      accessUser,
      nodes = [],
      releases = [],
      operations = [],
      profiles = [],
      requestOrigin = "",
    } = input;

    const operationsById = new Map(
      (Array.isArray(operations) ? operations : [])
        .filter((item) => item?.id)
        .map((item) => [item.id, item]),
    );
    const nowValue = Date.now();
    const warnings = getAccessUserAvailabilityWarnings(accessUser, nowValue);
    const targets = [];

    if (warnings.length > 0) {
      return {
        request_origin: requestOrigin,
        targets,
        warnings: uniqueStrings(warnings),
      };
    }

    for (const node of [...nodes].sort((left, right) =>
      getNodeDisplayName(left).localeCompare(getNodeDisplayName(right), "zh-CN")
    )) {
      const latest = findLatestSuccessfulReleaseForNode(node.id, releases, operationsById);
      if (!latest) {
        continue;
      }

      const snapshot = latest.snapshot;
      if (!snapshot) {
        warnings.push(
          `${getNodeDisplayName(node)} 的最近成功发布缺少可解析快照，暂无法生成分享信息。`,
        );
        continue;
      }

      const manifestUser = findManifestUser(snapshot.manifest, accessUser.id);
      if (!manifestUser) {
        continue;
      }

      const protocol =
        normalizeString(snapshot.manifest?.profile?.protocol)?.toLowerCase() ?? "vless";
      const profile =
        findProfileById(profiles, snapshot.manifest?.profile?.id) ??
        snapshot.manifest?.profile ??
        {};
      const renderedUser = inferRenderedUser(snapshot.inbound, manifestUser, protocol);
      if (!renderedUser) {
        continue;
      }

      const security = inferSecurity(snapshot.inbound, snapshot.manifest?.profile);
      const transport = inferTransport(snapshot.inbound, snapshot.manifest?.profile);
      const routeRecord = findReleaseRoute(latest.release, snapshot, node.id);
      const route =
        typeof resolveTrafficRoute === "function"
          ? resolveTrafficRoute(node, nodes, profile)
          : null;
      const effectiveAccessMode = route?.access_mode ?? routeRecord?.access_mode ?? "direct";
      const endpointHost =
        route?.entry_endpoint?.host ?? normalizeString(routeRecord?.entry_endpoint) ?? resolveEndpointHost(node);
      const endpointPort =
        route?.entry_port ??
        (Number.isInteger(Number(routeRecord?.entry_port)) ? Number(routeRecord.entry_port) : null) ??
        (Number.isInteger(Number(snapshot.inbound?.listen_port))
          ? Number(snapshot.inbound.listen_port)
          : Number(snapshot.manifest?.profile?.listen_port ?? 0) || null);
      const nodeName = getNodeDisplayName(node);
      const routeLabel = route?.route_label ?? routeRecord?.route_label ?? nodeName;
      const label = buildTargetLabel(routeLabel, protocol, security, transport);

      if (route && !route.publishable) {
        warnings.push(
          `${nodeName} 当前业务线路不可发布：${route.problems.join(" / ") || "入口地址或入口端口不可用"}。`,
        );
        continue;
      }

      if (effectiveAccessMode === "relay") {
        const entryNodeId = normalizeString(routeRecord?.entry_node_id) ?? route?.entry_node?.id ?? null;
        const entryNodeName =
          normalizeString(routeRecord?.entry_node_name) ??
          getNodeDisplayName(route?.entry_node) ??
          entryNodeId ??
          "入口节点";
        if (!entryNodeId) {
          warnings.push(`${nodeName} 的最近发布缺少入口节点信息，当前无法生成可用订阅。`);
          continue;
        }

        const entryStatus = resolveDeploymentStatus(latest.release, latest.operation, entryNodeId);
        if (entryStatus !== "success") {
          warnings.push(`${nodeName} 的入口节点 ${entryNodeName} 最近发布未成功，当前线路不应对外分享。`);
          continue;
        }
      }

      const target = {
        node_id: node.id,
        node_name: nodeName,
        provider: getNodeProvider(node),
        region: getNodeRegion(node),
        endpoint_host: endpointHost,
        endpoint_port: endpointPort,
        published: true,
        protocol,
        transport,
        security,
        label,
        access_mode: effectiveAccessMode,
        route_label: routeLabel,
        latest_release_id: latest.release.id,
        latest_release_created_at: latest.release.created_at ?? null,
        manifest_user: manifestUser,
        rendered_user: renderedUser,
        profile,
        inbound: snapshot.inbound,
      };

      if (
        security === "reality" &&
        !normalizeString(inferRealityBlock(snapshot.inbound, profile)?.public_key)
      ) {
        warnings.push(`${nodeName} 的 Reality 模板缺少 public_key，暂无法生成客户端分享链接。`);
      }

      if (!endpointHost) {
        warnings.push(`${nodeName} 当前缺少可用入口地址，暂无法生成直连分享链接。`);
      }

      targets.push(target);
    }

    return {
      request_origin: requestOrigin,
      targets,
      warnings: uniqueStrings(warnings),
    };
  }

  async function buildAccessUserShareResponse(input) {
    const options =
      input && typeof input === "object" && !Array.isArray(input) ? input.options ?? {} : {};
    const {
      accessUser,
      nodes = [],
      releases = [],
      operations = [],
      profiles = [],
      requestOrigin = "",
    } = input;
    const includeQr = options.includeQr !== false;

    const effective = findEffectiveUserTargets({
      accessUser,
      nodes,
      releases,
      operations,
      profiles,
      requestOrigin,
    });
    const aggregateSubscriptionUrl = buildAggregateSubscriptionUrl(accessUser?.share_token, {
      requestOrigin,
    });
    const aggregateQrSvg = includeQr ? await buildQrSvg(aggregateSubscriptionUrl) : null;
    const aggregateClashSubscriptionUrl = buildAggregateSubscriptionUrl(accessUser?.share_token, {
      requestOrigin,
      format: "clash",
    });
    const aggregateV2raySubscriptionUrl = buildAggregateSubscriptionUrl(accessUser?.share_token, {
      requestOrigin,
      format: "v2ray",
    });
    const aggregateClashQrSvg = includeQr ? await buildQrSvg(aggregateClashSubscriptionUrl) : null;
    const aggregateV2rayQrSvg = includeQr ? await buildQrSvg(aggregateV2raySubscriptionUrl) : null;

    const targets = await Promise.all(
      effective.targets.map(async (target) => {
        const nodeSubscriptionUrl = buildNodeSubscriptionUrl(accessUser?.share_token, target.node_id, {
          requestOrigin,
        });
        const subscriptionQrSvg = includeQr ? await buildQrSvg(nodeSubscriptionUrl) : null;
        const clashSubscriptionUrl = buildNodeSubscriptionUrl(accessUser?.share_token, target.node_id, {
          requestOrigin,
          format: "clash",
        });
        const v2raySubscriptionUrl = buildNodeSubscriptionUrl(accessUser?.share_token, target.node_id, {
          requestOrigin,
          format: "v2ray",
        });
        const clashSubscriptionQrSvg = includeQr ? await buildQrSvg(clashSubscriptionUrl) : null;
        const v2raySubscriptionQrSvg = includeQr ? await buildQrSvg(v2raySubscriptionUrl) : null;
        const shareUrl =
          target.protocol === "vmess"
            ? buildVmessShareUrl(target)
            : target.protocol === "hysteria2"
              ? buildHysteria2ShareUrl(target)
              : buildVlessShareUrl(target);
        const shareQrSvg = includeQr ? await buildQrSvg(shareUrl) : null;

        return {
          node_id: target.node_id,
          node_name: target.node_name,
          provider: target.provider,
          region: target.region,
          endpoint_host: target.endpoint_host,
          endpoint_port: target.endpoint_port,
          published: true,
          protocol: target.protocol,
          transport: target.transport,
          security: target.security,
          label: target.label,
          access_mode: target.access_mode,
          route_label: target.route_label,
          subscription_url: nodeSubscriptionUrl,
          subscription_qr_svg: subscriptionQrSvg,
          clash_subscription_url: clashSubscriptionUrl,
          clash_subscription_qr_svg: clashSubscriptionQrSvg,
          v2ray_subscription_url: v2raySubscriptionUrl,
          v2ray_subscription_qr_svg: v2raySubscriptionQrSvg,
          share_url: shareUrl,
          share_qr_svg: shareQrSvg,
          latest_release_id: target.latest_release_id,
          latest_release_created_at: target.latest_release_created_at,
        };
      }),
    );

    return {
      access_user: accessUser,
      aggregate: {
        subscription_url: aggregateSubscriptionUrl,
        subscription_qr_svg: aggregateQrSvg,
        clash_subscription_url: aggregateClashSubscriptionUrl,
        clash_subscription_qr_svg: aggregateClashQrSvg,
        v2ray_subscription_url: aggregateV2raySubscriptionUrl,
        v2ray_subscription_qr_svg: aggregateV2rayQrSvg,
        target_count: targets.length,
      },
      targets,
      warnings: effective.warnings,
    };
  }

  return {
    buildAccessUserShareResponse,
    buildAggregateSubscriptionUrl,
    buildNodeSubscriptionUrl,
    buildQrSvg,
    buildClashSubscriptionContent,
    buildBase64SubscriptionContent,
    buildSubscriptionContent,
    buildVlessShareUrl,
    buildVmessShareUrl,
    buildHysteria2ShareUrl,
    findEffectiveUserTargets,
    findLatestSuccessfulReleaseForNode,
    resolvePublicBaseUrl,
    resolveRequestOrigin,
    resolveSubscriptionFormat,
  };
}
