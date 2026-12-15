
                  )}

                  {node.type === "grayscale" && (
                    <>
                      <PropField label="Enabled">
                        <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: playMode ? "default" : "pointer" }}>
                          <input
                            type="checkbox"
                            disabled={playMode}
                            checked={!!props.enabled}
                            onChange={(e) => setExtraProp(svc, node.id, "enabled", e.target.checked)}
                          />
                          Desaturates the viewport
                        </label>
                      </PropField>
                      <PropField label={`Amount (${props.amount ?? 0}%)`}>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          step="1"
                          disabled={playMode}
                          value={props.amount ?? 0}
                          onChange={(e) => setExtraProp(svc, node.id, "amount", parseFloat(e.target.value))}
                          style={{ width: "100%" }}
                        />
                      </PropField>
                      <div style={{ color: COLORS.textMuted, fontSize: 11 }}>0% is normal color, 100% is fully black &amp; white.</div>
                    </>
                  )}

                  {node.type === "uicorner" && (
                    <PropField label={`Radius (${props.radius ?? 0}px)`}>
                      <input
                        type="range"
                        min="0"
                        max="80"
                        step="1"
                        disabled={playMode}
                        value={props.radius ?? 0}
                        onChange={(e) => setExtraProp(svc, node.id, "radius", parseFloat(e.target.value))}
                        style={{ width: "100%" }}
                      />
                    </PropField>
                  )}

                  {node.type === "uistroke" && (
                    <>
                      <PropField label="Color">
                        <input
                          type="color"
                          disabled={playMode}
                          value={props.color || "#000000"}
                          onChange={(e) => setExtraProp(svc, node.id, "color", e.target.value)}
                          style={{ width: "100%", height: 26, background: "#1c1c1c", border: "1px solid " + COLORS.border, borderRadius: 3 }}
                        />
                      </PropField>
                      <PropField label={`Thickness (${props.thickness ?? 0}px)`}>
                        <input
                          type="range"
                          min="0"
                          max="12"
                          step="1"
                          disabled={playMode}
                          value={props.thickness ?? 0}
                          onChange={(e) => setExtraProp(svc, node.id, "thickness", parseFloat(e.target.value))}
                          style={{ width: "100%" }}
                        />
                      </PropField>
                    </>
                  )}

                  {node.type === "remoteevent" && (
                    <>
                      <div style={{ color: COLORS.textMuted, lineHeight: 1.5 }}>Fires an event scripts could listen for.</div>
                      <button
                        disabled={playMode}
                        onClick={() => fireRemoteEvent(node.name)}
                        style={{ ...typeBtnStyle, width: "100%", flexDirection: "row", gap: 6 }}
                      >
                        🔥 Fire
                      </button>
                    </>
                  )}

                  {(node.type === "weld" || node.type === "bone") && (
                    <>
                      <div style={{ color: COLORS.textMuted, lineHeight: 1.5 }}>
                        {node.type === "weld" ? "Rigidly connects Part1 to Part0 — moving Part0 drags Part1 along." : "Links two parts together to help build a rig."}
                      </div>
                      <PropField label="Part0">
                        <select disabled={playMode} value={props.part0 ?? ""} onChange={(e) => setWeldPart(svc, node.id, "part0", e.target.value)} style={inputStyle}>
                          <option value="">— none —</option>
                          {objects.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
                        </select>
                      </PropField>
                      <PropField label="Part1">
                        <select disabled={playMode} value={props.part1 ?? ""} onChange={(e) => setWeldPart(svc, node.id, "part1", e.target.value)} style={inputStyle}>
                          <option value="">— none —</option>
                          {objects.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
                        </select>
                      </PropField>
                    </>
                  )}

                  {node.type === "humanoid" && (
                    <>
                      <PropField label={`Health (${props.health ?? 0}/${props.maxHealth ?? 100})`}>
                        <input
                          type="range"
                          min="0"
                          max={props.maxHealth ?? 100}
                          step="1"
                          disabled={playMode}
                          value={props.health ?? 0}
                          onChange={(e) => setExtraProp(svc, node.id, "health", parseFloat(e.target.value))}
                          style={{ width: "100%" }}
                        />
                      </PropField>
                      <PropField label="Max Health">
                        <input
                          type="number"
                          disabled={playMode}
                          value={props.maxHealth ?? 100}
                          onChange={(e) => setExtraProp(svc, node.id, "maxHealth", parseFloat(e.target.value))}
                          style={inputStyle}
                        />
                      </PropField>
                      <PropField label="Walk Speed">
                        <input
                          type="number"
                          disabled={playMode}
                          value={props.walkSpeed ?? 16}
                          onChange={(e) => setExtraProp(svc, node.id, "walkSpeed", parseFloat(e.target.value))}
                          style={inputStyle}
                        />
                      </PropField>
                    </>
                  )}

                  {node.type === "model" && (
                    <div style={{ color: COLORS.textMuted, lineHeight: 1.5 }}>A container for grouping parts together.</div>
                  )}

                  {node.type === "configuration" && (
                    <div style={{ color: COLORS.textMuted, lineHeight: 1.5 }}>Holds Value instances used to configure a system.</div>
                  )}

                  {node.type === "frame" && (
                    <div style={{ color: COLORS.textMuted, lineHeight: 1.5 }}>A rectangular container for other Gui instances.</div>
                  )}

                  {node.type === "button" && (
                    <PropField label="Text">
                      <input
                        disabled={playMode}
                        value={props.text ?? ""}
                        onChange={(e) => setExtraProp(svc, node.id, "text", e.target.value)}
                        style={inputStyle}
                      />
                    </PropField>
                  )}

                  {node.type === "layer" && (
                    <>
                      <div style={{ color: COLORS.textMuted, lineHeight: 1.5 }}>A layer of your 2D world. Layers higher in the list draw in front of the ones below.</div>
                      <PropField label="Locked">
                        <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: playMode ? "default" : "pointer" }}>
                          <input type="checkbox" disabled={playMode} checked={!!props.locked} onChange={(e) => setExtraProp(svc, node.id, "locked", e.target.checked)} />
                          Can't be selected or dragged on the canvas
                        </label>
                      </PropField>
                    </>
                  )}

                  {node.type === "gui" && (
                    <div style={{ color: COLORS.textMuted, lineHeight: 1.5 }}>A screen UI container — add Frames, Text, and Buttons inside it.</div>
                  )}

                  {node.type === "script" && (
                    <>
                      <PropField label="Language">
                        <select
                          disabled={playMode}
                          value={props.language || "luau"}
                          onChange={(e) => setExtraProp(svc, node.id, "language", e.target.value)}
                          style={inputStyle}
                        >
                          <option value="luau">Luau</option>
                          <option value="lua">Lua</option>
                          <option value="python">Python</option>
                          <option value="cpp">C++</option>
                        </select>
                      </PropField>
                      <button
                        onClick={() => { setOpenScript({ service: svc, id: node.id }); setCenterTab("script"); }}
                        style={{ ...typeBtnStyle, flexDirection: "row", width: "100%" }}
                      >
                        📝 Open Code Editor
                      </button>
                    </>
                  )}

                  {node.type === "image" && (
                    <>
                      <PropField label="Image">
                        <label style={{ ...typeBtnStyle, flexDirection: "row", width: "100%", boxSizing: "border-box", cursor: playMode ? "default" : "pointer" }}>
                          📁 {props.src ? "Replace Image…" : "Upload Image…"}
                          <input
                            type="file"
                            accept="image/*"
                            disabled={playMode}
                            style={{ display: "none" }}
                            onChange={(e) => { uploadGuiImage(svc, node.id, e.target.files && e.target.files[0]); e.target.value = ""; }}
                          />
                        </label>
                      </PropField>
                      <PropField label="Scale Type">
                        <select disabled={playMode} value={props.fit || "fill"} onChange={(e) => setExtraProp(svc, node.id, "fit", e.target.value)} style={inputStyle}>
                          <option value="fill">Stretch</option>
                          <option value="contain">Fit</option>
                          <option value="cover">Crop</option>
                        </select>
                      </PropField>
                      {!props.src && <div style={{ color: COLORS.textMuted, fontSize: 11, lineHeight: 1.4 }}>Upload a PNG, JPG, GIF or WebP and it shows up on screen right away.</div>}
                    </>
                  )}

                  {["frame", "text", "button", "image"].includes(node.type) && (
                    <>
                      <PropField label="Position">
                        <div style={{ display: "flex", gap: 5 }}>
                          {[["x", "X"], ["y", "Y"]].map(([k, l]) => (
                            <div key={k} style={{ flex: 1, display: "flex", alignItems: "center", background: "#1c1c1c", border: "1px solid " + COLORS.border, borderRadius: 3, overflow: "hidden" }}>
                              <span style={{ padding: "0 5px", color: COLORS.textMuted, fontWeight: 700, fontSize: 10 }}>{l}</span>
                              <input
                                type="number"
                                disabled={playMode}
                                value={Math.round(props[k] ?? 0)}
                                onChange={(e) => { const v = parseFloat(e.target.value); if (!Number.isNaN(v)) setExtraProp(svc, node.id, k, v); }}
                                style={{ width: "100%", background: "transparent", border: "none", color: COLORS.text, fontSize: 11, padding: "4px 3px", outline: "none" }}
                              />
                            </div>
                          ))}
                        </div>
                      </PropField>
                      <PropField label="Size">
                        <div style={{ display: "flex", gap: 5 }}>
                          {[["width", "W"], ["height", "H"]].map(([k, l]) => (
                            <div key={k} style={{ flex: 1, display: "flex", alignItems: "center", background: "#1c1c1c", border: "1px solid " + COLORS.border, borderRadius: 3, overflow: "hidden" }}>
                              <span style={{ padding: "0 5px", color: COLORS.textMuted, fontWeight: 700, fontSize: 10 }}>{l}</span>
                              <input
                                type="number"
                                min="10"
                                disabled={playMode}
                                value={Math.round(props[k] ?? 100)}
                                onChange={(e) => { const v = parseFloat(e.target.value); if (!Number.isNaN(v)) setExtraProp(svc, node.id, k, Math.max(10, v)); }}
                                style={{ width: "100%", background: "transparent", border: "none", color: COLORS.text, fontSize: 11, padding: "4px 3px", outline: "none" }}
                              />
                            </div>
                          ))}
                        </div>
                      </PropField>
                      <PropField label={`Rotation (${Math.round(props.rotation ?? 0)}°)`}>
                        <input
                          type="range"
                          min="-180"
                          max="180"
                          step="1"
                          disabled={playMode}
                          value={Math.round(props.rotation ?? 0)}
                          onChange={(e) => setExtraProp(svc, node.id, "rotation", parseFloat(e.target.value))}
                          style={{ width: "100%" }}
                        />
                        <div style={{ display: "flex", gap: 5, marginTop: 6 }}>
                          {[["⟲ 90°", -90], ["⟳ 90°", 90]].map(([label, delta]) => (
                            <button
                              key={label}
                              disabled={playMode}
                              onClick={() => setExtraProp(svc, node.id, "rotation", ((((Math.round(props.rotation ?? 0) + delta + 180) % 360) + 360) % 360) - 180)}
                              style={{ ...typeBtnStyle, flexDirection: "row", flex: 1, width: "auto" }}
                            >
                              {label}
                            </button>
                          ))}
                          <button disabled={playMode} onClick={() => setExtraProp(svc, node.id, "rotation", 0)} style={{ ...typeBtnStyle, flexDirection: "row", flex: 1, width: "auto" }}>
                            Reset
                          </button>
                        </div>
                      </PropField>
                    </>
                  )}

                  {["frame", "text", "button", "image", "gui", "layer"].includes(node.type) && (
                    <PropField label={`Visibility (${props.visibility ?? 100}%)`}>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        step="1"
                        disabled={playMode}
                        value={props.visibility ?? 100}
                        onChange={(e) => setExtraProp(svc, node.id, "visibility", parseFloat(e.target.value))}
                        style={{ width: "100%" }}
                      />
                    </PropField>
                  )}

                  {"color" in props && (
                    <PropField label="Color">
                      <input
                        type="color"
                        disabled={playMode}
                        value={props.color}
                        onChange={(e) => setExtraProp(svc, node.id, "color", e.target.value)}
                        style={{ width: "100%", height: 26, background: "#1c1c1c", border: "1px solid " + COLORS.border, borderRadius: 3 }}
                      />
                    </PropField>
                  )}
                </div>
              );
            })()
          ) : selectedService ? (
            <div style={{ padding: 14, color: COLORS.textMuted, lineHeight: 1.5 }}>{SERVICE_INFO[selectedService]}</div>
          ) : !selectedMeta || !transform ? (
            <div style={{ padding: 14, color: COLORS.textMuted, lineHeight: 1.5 }}>Select a part to view and edit its properties.</div>
          ) : (
            <div style={{ padding: 10, display: "flex", flexDirection: "column", gap: 12 }}>
              <PropField label="Name">
                <input
                  disabled={playMode}
                  value={selectedMeta.name}
                  onChange={(e) => setName(selectedMeta.id, e.target.value)}
                  style={inputStyle}
                />
              </PropField>

              <Vec3Field label="Position" values={transform.position} disabled={playMode} onChange={(axis, v) => setField("position", axis, v)} step={0.1} />
              <Vec3Field label="Size" values={transform.size} disabled={playMode} onChange={(axis, v) => setField("size", axis, v)} step={0.1} min={0.05} />
              <Vec3Field label="Rotation°" values={transform.rotationDeg} disabled={playMode} onChange={(axis, v) => setField("rotationDeg", axis, v)} step={1} />

              <PropField label="Color">
                <input
                  type="color"
                  disabled={playMode}
                  value={selectedMeta.color}
                  onChange={(e) => setColor(selectedMeta.id, e.target.value)}
                  style={{ width: "100%", height: 26, background: "#1c1c1c", border: "1px solid " + COLORS.border, borderRadius: 3 }}
                />
              </PropField>

              <PropField label="Material">
                <select
                  disabled={playMode}
                  value={selectedMeta.material}
                  onChange={(e) => setMaterial(selectedMeta.id, e.target.value)}
                  style={inputStyle}
                >
                  {MATERIALS.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </PropField>

              <PropField label="Surface Texture">
                <select
                  disabled={playMode}
                  value={selectedMeta.surfaceTexture || "default"}
                  onChange={(e) => setSurfaceTexture(selectedMeta.id, e.target.value)}
                  style={inputStyle}
                >
                  <option value="default">Default</option>
                  <option value="faces">Faces</option>
                </select>
              </PropField>

              <PropField label={`Visibility (${selectedMeta.visibility ?? 100}%)`}>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  disabled={playMode}
                  value={selectedMeta.visibility ?? 100}
                  onChange={(e) => setVisibility(selectedMeta.id, e.target.value)}
                  style={{ width: "100%" }}
                />
              </PropField>

              <div style={{ borderTop: "1px solid " + COLORS.border, paddingTop: 10, display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.text }}>Physics</div>
                <PropField label="Anchored">
                  <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: playMode ? "default" : "pointer" }}>
                    <input
                      type="checkbox"
                      disabled={playMode}
                      checked={selectedMeta.anchored === true}
                      onChange={(e) => setPhysicsProp(selectedMeta.id, "anchored", e.target.checked)}
                    />
                    <span>Fixed in place (no gravity or force)</span>
                  </label>
                </PropField>

                <PropField label="Mass">
                  <input
                    type="number"
                    min="0.1"
                    step="0.1"
                    disabled={playMode || selectedMeta.anchored === true}
                    value={selectedMeta.mass ?? DEFAULT_PART_PHYSICS.mass}
                    onChange={(e) => setPhysicsProp(selectedMeta.id, "mass", e.target.value)}
                    style={inputStyle}
                  />
                </PropField>

                <PropField label="Continuous Force (X / Y / Z)">
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 5 }}>
                    {[
                      { axis: "X", key: "forceX" },
                      { axis: "Y", key: "forceY" },
                      { axis: "Z", key: "forceZ" },
                    ].map(({ axis, key }) => (
                      <label key={key} style={{ display: "flex", flexDirection: "column", gap: 3, color: COLORS.textMuted, fontSize: 10 }}>
                        {axis}
                        <input
                          type="number"
                          step="1"
                          disabled={playMode || selectedMeta.anchored === true}
                          value={selectedMeta[key] ?? 0}
                          onChange={(e) => setPhysicsProp(selectedMeta.id, key, e.target.value)}
                          style={{ ...inputStyle, padding: "5px 4px" }}
                        />
                      </label>
                    ))}
                  </div>
                  <div style={{ color: COLORS.textMuted, fontSize: 10, marginTop: 4 }}>Force is applied continuously while Play is running.</div>
                </PropField>

                <PropField label={`Friction (${Number(selectedMeta.friction ?? DEFAULT_PART_PHYSICS.friction).toFixed(2)})`}>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    disabled={playMode || selectedMeta.anchored === true}
                    value={selectedMeta.friction ?? DEFAULT_PART_PHYSICS.friction}
                    onChange={(e) => setPhysicsProp(selectedMeta.id, "friction", e.target.value)}
                    style={{ width: "100%" }}
                  />
                </PropField>

                <PropField label={`Bounciness (${Number(selectedMeta.restitution ?? DEFAULT_PART_PHYSICS.restitution).toFixed(2)})`}>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    disabled={playMode || selectedMeta.anchored === true}
                    value={selectedMeta.restitution ?? DEFAULT_PART_PHYSICS.restitution}
                    onChange={(e) => setPhysicsProp(selectedMeta.id, "restitution", e.target.value)}
                    style={{ width: "100%" }}
                  />
                </PropField>
                <div style={{ color: COLORS.textMuted, fontSize: 10, lineHeight: 1.4 }}>
                  Gravity is {PHYSICS_GRAVITY} units/s². Off-center impacts make unanchored parts rotate and tumble; anchored parts stay fixed.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* status bar */}
      <div style={{ height: 22, background: COLORS.statusBar, display: "flex", alignItems: "center", padding: "0 10px", fontSize: 11, flexShrink: 0, gap: 16 }}>
        <span>{selectedMeta ? `Selected: ${selectedMeta.name}` : selectedService ? `Selected: ${selectedService}` : selectedExtra ? "Selected: item" : "No selection"}</span>
        {!is2D && <span>Tool: {tool}</span>}
        <span style={{ opacity: 0.9 }}>
          {autosaveInfo
            ? autosaveInfo.failed
              ? "⚠ Autosave failed"
              : `☁ Autosaved ${new Date(autosaveInfo.time).toLocaleTimeString()}${autosaveInfo.durable ? "" : " (this session)"}`
            : "☁ Autosave on"}
        </span>
        <span style={{ marginLeft: "auto" }}>
          {is2D
            ? `${guiElements.length} element${guiElements.length === 1 ? "" : "s"} · 2D`
            : `${workspacePartCount} part${workspacePartCount === 1 ? "" : "s"} in Workspace`}
        </span>
      </div>

      <ContextMenu menu={contextMenu} clipboard={clipboard} onAction={handleContextAction} onClose={closeContextMenu} mode2d={is2D} />
      <MoveToPicker target={moveToTarget} options={collectContainerOptions(extraTrees, SERVICES.map((sv) => sv.key))} onPick={performMoveTo} onCancel={() => setMoveToTarget(null)} />
      {editMenuOpen && (
        <>
          <div onClick={() => setEditMenuOpen(false)} onContextMenu={(e) => { e.preventDefault(); setEditMenuOpen(false); }} style={{ position: "fixed", inset: 0, zIndex: 99998 }} />
          <div style={{ position: "fixed", left: editMenuPos.left, top: editMenuPos.top, background: COLORS.panel, border: "1px solid " + COLORS.border, borderRadius: 4, boxShadow: "0 4px 16px rgba(0,0,0,0.6)", zIndex: 99999, minWidth: 200, padding: "4px 0" }}>
            <MenuItem label="↩ Undo" hint="Ctrl+Z" disabled={!canUndo} onClick={() => { setEditMenuOpen(false); undo(); }} />
            <MenuItem label="↪ Redo" hint="Ctrl+X" disabled={!canRedo} onClick={() => { setEditMenuOpen(false); redo(); }} />
          </div>
        </>
      )}
      {fileMenuOpen && (
        <>
          <div onClick={() => setFileMenuOpen(false)} onContextMenu={(e) => { e.preventDefault(); setFileMenuOpen(false); }} style={{ position: "fixed", inset: 0, zIndex: 99998 }} />
          <div style={{ position: "fixed", left: fileMenuPos.left, top: fileMenuPos.top, background: COLORS.panel, border: "1px solid " + COLORS.border, borderRadius: 4, boxShadow: "0 4px 16px rgba(0,0,0,0.6)", zIndex: 99999, minWidth: 190, padding: "4px 0" }}>
            <MenuItem label="💾 Save Project" onClick={() => { saveProject(); setFileMenuOpen(false); }} />
            <MenuItem label="📂 Load Project…" onClick={() => { setFileMenuOpen(false); loadInputRef.current && loadInputRef.current.click(); }} />
            <div style={{ height: 1, background: COLORS.border, margin: "4px 0" }} />
            <MenuItem label="Plugins" onClick={() => { showToast("Plugins browser isn't available in this preview"); setFileMenuOpen(false); }} />
            <MenuItem label="Import (OBJ / FBX)" onClick={() => { showToast("Import isn't available in this preview"); setFileMenuOpen(false); }} />
            <MenuItem label="Export (OBJ / FBX)" onClick={() => { showToast("Export isn't available in this preview"); setFileMenuOpen(false); }} />
          </div>
        </>
      )}
      <input
        ref={loadInputRef}
        type="file"
        accept=".zip"
        style={{ display: "none" }}
        onChange={(e) => {
          const file = e.target.files && e.target.files[0];
          if (file) loadProjectFile(file);
          e.target.value = "";
        }}
      />
    </div>
  );
}

function darkenColor(hex, amount) {
  const c = (hex || "#888888").replace("#", "");
  const full = c.length === 3 ? c.split("").map((ch) => ch + ch).join("") : c;
  const num = parseInt(full, 16) || 0x888888;
  let r = (num >> 16) & 255, g = (num >> 8) & 255, b = num & 255;
  r = Math.max(0, Math.round(r * (1 - amount)));
  g = Math.max(0, Math.round(g * (1 - amount)));
  b = Math.max(0, Math.round(b * (1 - amount)));
  return `rgb(${r},${g},${b})`;
}

const GUI_ELEMENT_TYPES = ["frame", "button", "text", "image"];

// flat list of on-screen elements. A Gui / Layer's Visibility carries down to everything inside it.
// In 2D mode each element also gets a stacking order (top of the Layers list = frontmost), Layers
// elements live in the world, and StarterGui elements are HUD pinned to the camera view.
function collectGuiElements(trees, mode = "3d") {
  const out = [];
  let order = 0;
  const walk = (service, nodes, inherited, locked) => {
    nodes.forEach((n) => {
      const lockedHere = locked || (n.type === "layer" && !!n.props.locked);
      if (GUI_ELEMENT_TYPES.includes(n.type)) {
        const is2d = mode === "2d";
        out.push({
          service,
          node: n,
          inherited,
          locked: lockedHere,
          hud: is2d && service === "StarterGui",
          z: is2d ? (service === "StarterGui" ? 100000 : 50000) - order : undefined,
        });
        order++;
      }
      const next = n.type === "gui" || n.type === "layer" ? inherited * ((n.props.visibility ?? 100) / 100) : inherited;
      walk(service, n.children, next, lockedHere);
    });
  };
  const services = mode === "2d" ? ["Layers", "StarterGui"] : Object.keys(trees);
  services.forEach((service) => walk(service, trees[service] || [], 1, false));
  return out;
}

// moves a node one step earlier/later among its siblings (used for Layer / element ordering)
function treeMoveSibling(nodes, id, dir) {
  const idx = nodes.findIndex((n) => n.id === id);
  if (idx >= 0) {
    const to = idx + dir;
    if (to < 0 || to >= nodes.length) return nodes;
    const arr = [...nodes];
    [arr[idx], arr[to]] = [arr[to], arr[idx]];
    return arr;
  }
  return nodes.map((n) => ({ ...n, children: treeMoveSibling(n.children, id, dir) }));
}

function ResizeHandle({ onStart }) {
  return (
    <div
      onMouseDown={onStart}
      title="Drag to resize"
      style={{
        position: "absolute",
        right: -5,
        bottom: -5,
        width: 11,
        height: 11,
        background: COLORS.accent,
        border: "1px solid #fff",
        borderRadius: 2,
        cursor: "nwse-resize",
        pointerEvents: "auto",
      }}
    />
  );
}

function RotateHandle({ onStart }) {
  return (
    <>
      <div style={{ position: "absolute", left: "50%", top: -26, width: 1, height: 22, background: COLORS.accent, transform: "translateX(-50%)", pointerEvents: "none" }} />
      <div
        onMouseDown={onStart}
        title="Drag to rotate — hold Shift to snap to 15°"
        style={{
          position: "absolute",
          left: "50%",
          top: -42,
          width: 18,
          height: 18,
          marginLeft: -9,
          borderRadius: "50%",
          background: COLORS.accent,
          border: "2px solid #fff",
          boxShadow: "0 1px 4px rgba(0,0,0,0.5)",
          color: "#fff",
          fontSize: 12,
          lineHeight: "14px",
          textAlign: "center",
          cursor: "grab",
          pointerEvents: "auto",
          userSelect: "none",
        }}
      >
        ↻
      </div>
    </>
  );
}

function ScreenGuiOverlay({ elements, selectedExtra, selectExtra, setExtraProp, playMode, scale = 1, hudOffset }) {
  const overlayRef = useRef(null);
  const scaleRef = useRef(scale);
  scaleRef.current = scale;
  const hudOff = hudOffset || { x: 0, y: 0 };
  const resizeRef = useRef(null);
  const moveRef = useRef(null);
  const rotateRef = useRef(null);
  const [pressedId, setPressedId] = useState(null);

  useEffect(() => {
    const onMove = (e) => {
      const rz = resizeRef.current;
      if (rz) {
        const dx = (e.clientX - rz.startX) / scaleRef.current;
        const dy = (e.clientY - rz.startY) / scaleRef.current;
        let newW = rz.startW;
        let newH = rz.startH;
        if (e.shiftKey) {
          // shift = resize one dimension at a time (whichever way you're actually dragging),
          // for more precise sizing instead of width and height changing together
          if (Math.abs(dx) >= Math.abs(dy)) newW = Math.max(30, rz.startW + dx);
          else newH = Math.max(20, rz.startH + dy);
        } else {
          newW = Math.max(30, rz.startW + dx);
          newH = Math.max(20, rz.startH + dy);
        }
        setExtraProp(rz.service, rz.id, "width", newW);
        setExtraProp(rz.service, rz.id, "height", newH);
        return;
      }
      const mv = moveRef.current;
      if (mv) {
        const dx = (e.clientX - mv.startClientX) / scaleRef.current;
        const dy = (e.clientY - mv.startClientY) / scaleRef.current;
        if (Math.abs(dx) + Math.abs(dy) > 4 / scaleRef.current) mv.moved = true;
        setExtraProp(mv.service, mv.id, "x", mv.startX + dx);
        setExtraProp(mv.service, mv.id, "y", mv.startY + dy);
        return;
      }
      const rt = rotateRef.current;
      if (rt) {
        let angle = (Math.atan2(e.clientY - rt.centerY, e.clientX - rt.centerX) * 180) / Math.PI + 90;
        if (e.shiftKey) angle = Math.round(angle / 15) * 15;
        angle = ((((Math.round(angle) + 180) % 360) + 360) % 360) - 180;
        setExtraProp(rt.service, rt.id, "rotation", angle);
      }
    };
    const onUp = () => {
      resizeRef.current = null;
      rotateRef.current = null;
      if (moveRef.current && !moveRef.current.moved) {
        selectExtra(moveRef.current.service, moveRef.current.id);
      }
      moveRef.current = null;
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, [setExtraProp, selectExtra]);

  const startResize = (e, service, node, w, h) => {
    e.stopPropagation();
    e.preventDefault();
    resizeRef.current = {
      service,
      id: node.id,
      startX: e.clientX,
      startY: e.clientY,
      startW: w,
      startH: h,
      startPropX: node.props.x || 0,
      startPropY: node.props.y || 0,
    };
  };

  const startMove = (e, service, node) => {
    if (playMode) return;
    e.stopPropagation();
    moveRef.current = {
      service,
      id: node.id,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startX: node.props.x || 0,
      startY: node.props.y || 0,
      moved: false,
    };
  };

  const startRotate = (e, service, node, x, y) => {
    e.stopPropagation();
    e.preventDefault();
    // the element's own box (a rotated box keeps the same center), so this works under any zoom/pan
    const box = e.currentTarget.parentElement.getBoundingClientRect();
    rotateRef.current = {
      service,
      id: node.id,
      centerX: box.left + box.width / 2,
      centerY: box.top + box.height / 2,
    };
  };

  return (
    <div ref={overlayRef} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {elements.map(({ service, node, inherited, z, hud, locked }) => {
        const isSelected = selectedExtra && selectedExtra.id === node.id;
        const w = node.props.width || 200;
        const h = node.props.height || (node.type === "text" ? 40 : node.type === "button" ? 44 : 150);
        const x = node.props.x || 0;
        const y = node.props.y || 0;
        const rotation = node.props.rotation || 0;
        const opacity = Math.max(0, Math.min(1, (inherited ?? 1) * ((node.props.visibility ?? 100) / 100)));
        const common = {
          position: "absolute",
          left: `calc(50% + ${x + (hud ? hudOff.x : 0)}px)`,
          top: `calc(50% + ${y + (hud ? hudOff.y : 0)}px)`,
          transform: `translate(-50%,-50%) rotate(${rotation}deg)`,
          width: w,
          height: h,
          boxSizing: "border-box",
          pointerEvents: playMode || locked ? "none" : "auto",
          outline: isSelected ? "2px solid " + COLORS.accent : "none",
          outlineOffset: 2,
          cursor: playMode ? "default" : "move",
          zIndex: z,
        };
        // handles live on the outer wrapper so they stay fully visible even at 0% Visibility
        const handles = isSelected && !playMode && !locked && (
          <>
            <ResizeHandle onStart={(e) => startResize(e, service, node, w, h)} />
            <RotateHandle onStart={(e) => startRotate(e, service, node, x, y)} />
          </>
        );

        // UICorner / UIStroke children modify how a Frame/Button/Text/Image renders
        let cornerRadius = 0;
        let stroke = null;
        node.children.forEach((c) => {
          if (c.type === "uicorner") cornerRadius = c.props.radius || 0;
          if (c.type === "uistroke") stroke = { color: c.props.color || "#000000", thickness: c.props.thickness || 0 };
        });
        const fillStyle = { position: "absolute", inset: 0, boxSizing: "border-box", opacity, borderRadius: cornerRadius };

        if (node.type === "frame") {
          return (
            <div key={node.id} onMouseDown={(e) => startMove(e, service, node)} style={common}>
              <div style={{ ...fillStyle, background: node.props.color || "#e07b28", border: stroke ? `${stroke.thickness}px solid ${stroke.color}` : "1px solid rgba(0,0,0,0.35)" }} />
              {handles}
            </div>
          );
        }
        if (node.type === "button") {
          const fill = darkenColor(node.props.color || "#3fa84a", pressedId === node.id ? 0.45 : 0.2);
          return (
            <div
              key={node.id}
              onMouseDown={(e) => { setPressedId(node.id); startMove(e, service, node); }}
              onMouseUp={() => setPressedId(null)}
              onMouseLeave={() => setPressedId(null)}
              style={common}
            >
              <div
                style={{
                  ...fillStyle,
                  background: fill,
                  border: stroke ? `${stroke.thickness}px solid ${stroke.color}` : "1px solid rgba(0,0,0,0.4)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontSize: 13,
                  userSelect: "none",
                }}
              >
                {node.props.text ?? node.name}
              </div>
              {handles}
            </div>
          );
        }
        if (node.type === "text") {
          return (
            <div key={node.id} onMouseDown={(e) => startMove(e, service, node)} style={common}>
              <div
                style={{
                  ...fillStyle,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: node.props.color || "#ffffff",
                  fontSize: 16,
                  fontWeight: 600,
                  textAlign: "center",
                  background: isSelected ? "rgba(255,255,255,0.06)" : "transparent",
                  textShadow: stroke ? "none" : "0 1px 3px rgba(0,0,0,0.6)",
                  WebkitTextStroke: stroke ? `${stroke.thickness}px ${stroke.color}` : undefined,
                }}
              >
                {node.props.text || ""}
              </div>
              {handles}
            </div>
          );
        }
        if (node.type === "image") {
          return (
            <div key={node.id} onMouseDown={(e) => startMove(e, service, node)} style={common}>
              <div
                style={{
                  ...fillStyle,
                  overflow: "hidden",
                  border: stroke ? `${stroke.thickness}px solid ${stroke.color}` : node.props.src ? "none" : "1px dashed rgba(255,255,255,0.5)",
                  background: node.props.src ? "transparent" : "rgba(0,0,0,0.25)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "rgba(255,255,255,0.7)",
                  fontSize: 12,
                }}
              >
                {node.props.src ? (
                  <img
                    src={node.props.src}
                    alt={node.name}
                    draggable={false}
                    style={{ width: "100%", height: "100%", objectFit: node.props.fit || "fill", display: "block", pointerEvents: "none", userSelect: "none" }}
                  />
                ) : (
                  "No image — upload one in Properties"
                )}
              </div>
              {handles}
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}

// ----------------------------- 2D editor canvas -----------------------------
// A pannable / zoomable 2D world. Layers elements live in the world; StarterGui (HUD) elements are
// pinned to the Camera. The Camera is a draggable, resizable frame — Play shows only what it sees.
function Canvas2D({ elements, camera, setCamera, cameraSelected, onSelectCamera, onDeselect, selectedExtra, selectExtra, setExtraProp, playMode }) {
  const rootRef = useRef(null);
  const [size, setSize] = useState({ w: 800, h: 500 });
  const [view, setView] = useState({ x: 0, y: 0, zoom: 1 });
  const viewRef = useRef(view);
  viewRef.current = view;
  const cameraRef2 = useRef(camera);
  cameraRef2.current = camera;
  const setCameraRef = useRef(setCamera);
  setCameraRef.current = setCamera;
  const deselectRef = useRef(onDeselect);
  deselectRef.current = onDeselect;
  const dragRef = useRef(null);

  // keep track of the canvas size
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const measure = () => setSize({ w: el.clientWidth || 800, h: el.clientHeight || 500 });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // start with the camera centered in view
  useEffect(() => {
    setView({ x: -cameraRef2.current.x, y: -cameraRef2.current.y, zoom: 1 });
  }, []);

  // scroll wheel zooms toward the cursor (native listener so the page doesn't scroll)
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const onWheel = (e) => {
      if (playMode) return;
      e.preventDefault();
      const r = el.getBoundingClientRect();
      const cx = e.clientX - (r.left + r.width / 2);
      const cy = e.clientY - (r.top + r.height / 2);
      const v = viewRef.current;
      const z2 = Math.max(0.15, Math.min(4, v.zoom * (e.deltaY < 0 ? 1.1 : 1 / 1.1)));
      const k = z2 / v.zoom;
      setView({ x: cx - (cx - v.x) * k, y: cy - (cy - v.y) * k, zoom: z2 });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [playMode]);

  useEffect(() => {
    const onMove = (e) => {
      const d = dragRef.current;
      if (!d) return;
      const dx = e.clientX - d.sx;
      const dy = e.clientY - d.sy;
      if (Math.abs(dx) + Math.abs(dy) > 3) d.moved = true;
      const z = viewRef.current.zoom;
      if (d.type === "pan") {
        setView({ x: d.vx + dx, y: d.vy + dy, zoom: z });
      } else if (d.type === "cam") {
        setCameraRef.current({ x: Math.round(d.cx + dx / z), y: Math.round(d.cy + dy / z) });
      } else if (d.type === "camResize") {
        setCameraRef.current({
          width: Math.max(160, Math.round(d.cw + (2 * dx) / z)),
          height: Math.max(90, Math.round(d.ch + (2 * dy) / z)),
        });
      }
    };
    const onUp = () => {
      const d = dragRef.current;
      dragRef.current = null;
      if (d && d.type === "pan" && !d.moved && d.button === 0) deselectRef.current();
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  const bgDown = (e) => {
    if (playMode) return;
    dragRef.current = { type: "pan", sx: e.clientX, sy: e.clientY, vx: view.x, vy: view.y, moved: false, button: e.button };
  };
  const camDown = (e, type) => {
    e.stopPropagation();
    e.preventDefault();
    onSelectCamera();
    dragRef.current = { type, sx: e.clientX, sy: e.clientY, cx: camera.x, cy: camera.y, cw: camera.width, ch: camera.height, moved: false };
  };

  const hudOffset = { x: camera.x, y: camera.y };
  const frame = { left: camera.x - camera.width / 2, top: camera.y - camera.height / 2, width: camera.width, height: camera.height };

  let content;
  if (playMode) {
    const z = Math.max(0.05, Math.min(size.w / camera.width, size.h / camera.height));
    content = (
      <div style={{ position: "absolute", left: (size.w - camera.width * z) / 2, top: (size.h - camera.height * z) / 2, width: camera.width * z, height: camera.height * z, overflow: "hidden", background: camera.background }}>
        <div style={{ position: "absolute", left: "50%", top: "50%", width: 0, height: 0, transform: `translate(${-camera.x * z}px, ${-camera.y * z}px) scale(${z})`, transformOrigin: "0 0" }}>
          <ScreenGuiOverlay elements={elements} selectedExtra={null} selectExtra={selectExtra} setExtraProp={setExtraProp} playMode scale={z} hudOffset={hudOffset} />
        </div>
      </div>
    );
  } else {
    const g = 50 * view.zoom;
    content = (
      <>
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 0,
            height: 0,
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.zoom})`,
            transformOrigin: "0 0",
          }}
        >
          <div style={{ position: "absolute", ...frame, background: camera.background, zIndex: 0, pointerEvents: "none" }} />
          <ScreenGuiOverlay elements={elements} selectedExtra={selectedExtra} selectExtra={selectExtra} setExtraProp={setExtraProp} playMode={false} scale={view.zoom} hudOffset={hudOffset} />
          <div style={{ position: "absolute", ...frame, zIndex: 200000, pointerEvents: "none", boxSizing: "border-box", border: `${2 / view.zoom}px solid ${cameraSelected ? COLORS.accent : "rgba(255,255,255,0.55)"}` }} />
          <div
            onMouseDown={(e) => camDown(e, "cam")}
            title="Drag to move the camera"
            style={{
              position: "absolute",
              left: frame.left,
              top: frame.top - 22 / view.zoom,
              height: 22 / view.zoom,
              padding: `0 ${8 / view.zoom}px`,
              display: "flex",
              alignItems: "center",
              gap: 6 / view.zoom,
              fontSize: 12 / view.zoom,
              whiteSpace: "nowrap",
              background: cameraSelected ? COLORS.accent : "rgba(60,60,60,0.95)",
              color: "#fff",
              borderRadius: `${4 / view.zoom}px ${4 / view.zoom}px 0 0`,
              cursor: "grab",
              zIndex: 200001,
              userSelect: "none",
            }}
          >
            📷 Camera ({camera.x}, {camera.y})
          </div>
          <div
            onMouseDown={(e) => camDown(e, "camResize")}
            title="Drag to change the camera view size"
            style={{
              position: "absolute",
              left: frame.left + frame.width - 6 / view.zoom,
              top: frame.top + frame.height - 6 / view.zoom,
              width: 12 / view.zoom,
              height: 12 / view.zoom,
              background: COLORS.accent,
              border: `${1 / view.zoom}px solid #fff`,
              cursor: "nwse-resize",
              zIndex: 200001,
            }}
          />
        </div>
        <div style={{ position: "absolute", right: 10, top: 10, display: "flex", gap: 6, alignItems: "center", zIndex: 5 }}>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", background: "rgba(0,0,0,0.4)", padding: "4px 8px", borderRadius: 4 }}>{Math.round(view.zoom * 100)}%</span>
          <button
            onMouseDown={(e) => e.stopPropagation()}
            onClick={() => setView({ x: -camera.x, y: -camera.y, zoom: 1 })}
            style={{ fontSize: 11, color: "#fff", background: "rgba(0,0,0,0.5)", border: "1px solid rgba(255,255,255,0.25)", borderRadius: 4, padding: "4px 8px", cursor: "pointer" }}
          >
            ⌖ Center on camera
          </button>
        </div>
        <div style={{ position: "absolute", left: 10, bottom: 10, color: "rgba(255,255,255,0.75)", fontSize: 11, background: "rgba(0,0,0,0.35)", padding: "5px 9px", borderRadius: 4, lineHeight: 1.5, pointerEvents: "none" }}>
          Drag background: pan &nbsp;•&nbsp; Scroll: zoom &nbsp;•&nbsp; Drag the 📷 tab: move the camera &nbsp;•&nbsp; Drag elements to move them
        </div>
      </>
    );
  }

  const g = 50 * view.zoom;
  return (
    <div
      ref={rootRef}
      onMouseDown={bgDown}
      onContextMenu={(e) => e.preventDefault()}
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        backgroundColor: playMode ? "#000" : "#202124",
        backgroundImage: playMode ? "none" : "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
        backgroundSize: `${g}px ${g}px`,
        backgroundPosition: `${size.w / 2 + view.x}px ${size.h / 2 + view.y}px`,
        cursor: playMode ? "default" : "default",
      }}
    >
      {content}
    </div>
  );
}

function MenuItem({ label, onClick, disabled, danger, hint }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onClick={disabled ? undefined : onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        padding: "6px 12px",
        cursor: disabled ? "default" : "pointer",
        color: disabled ? "#666" : danger ? "#e05555" : COLORS.text,
        background: hover && !disabled ? COLORS.btnActive : "transparent",
        whiteSpace: "nowrap",
        display: "flex",
        justifyContent: "space-between",
        gap: 28,
      }}
    >
      <span>{label}</span>
      {hint && <span style={{ color: disabled ? "#555" : COLORS.textMuted, fontSize: 11 }}>{hint}</span>}
    </div>
  );
}

function ContextMenu({ menu, clipboard, onAction, onClose, mode2d }) {
  if (!menu) return null;
  const { x, y, target } = menu;
  const isService = target.kind === "service";
  const isPart = target.kind === "part";
  const isExtra = target.kind === "extra";
  const win = typeof window !== "undefined" ? window : { innerWidth: 1000, innerHeight: 800 };
  const left = Math.min(x, win.innerWidth - 190);
  const top = Math.min(y, win.innerHeight - 300);
  return (
    <>
      <div onClick={onClose} onContextMenu={(e) => { e.preventDefault(); onClose(); }} style={{ position: "fixed", inset: 0, zIndex: 999 }} />
      <div style={{ position: "fixed", left, top, background: COLORS.panel, border: "1px solid " + COLORS.border, borderRadius: 4, boxShadow: "0 4px 16px rgba(0,0,0,0.5)", zIndex: 1000, minWidth: 170, padding: "4px 0", fontSize: 12 }}>
        {!isService && <MenuItem label="Copy" onClick={() => onAction("copy")} />}
        {!isService && <MenuItem label="Cut" onClick={() => onAction("cut")} />}
        <MenuItem label="Paste" disabled={!clipboard} onClick={() => onAction("paste")} />
        {(isPart || isExtra) && <MenuItem label="Duplicate" onClick={() => onAction("duplicate")} />}
        {mode2d && isExtra && <MenuItem label="Bring Forward ↑" onClick={() => onAction("forward")} />}
        {mode2d && isExtra && <MenuItem label="Send Backward ↓" onClick={() => onAction("backward")} />}
        {!isService && <MenuItem label="Rename" onClick={() => onAction("rename")} />}
        {!isService && <MenuItem label="Put in Folder" onClick={() => onAction("groupFolder")} />}
        {!isService && <MenuItem label="Put in Model" onClick={() => onAction("groupModel")} />}
        {!isService && <MenuItem label="Move to…" onClick={() => onAction("moveTo")} />}
        {!isService && <MenuItem label="Delete" danger onClick={() => onAction("delete")} />}
      </div>
    </>
  );
}

function MoveToPicker({ target, options, onPick, onCancel }) {
  if (!target) return null;
  return (
    <>
      <div onClick={onCancel} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 999 }} />
      <div style={{ position: "fixed", left: "50%", top: "50%", transform: "translate(-50%,-50%)", background: COLORS.panel, border: "1px solid " + COLORS.border, borderRadius: 6, padding: 14, zIndex: 1000, width: 280, maxHeight: 360, overflowY: "auto" }}>
        <div style={{ fontWeight: 600, marginBottom: 8, color: COLORS.text }}>Move to…</div>
        {options.map((o, i) => (
          <div
            key={i}
            onClick={() => onPick(o)}
            style={{ padding: "6px 8px", cursor: "pointer", borderRadius: 3, fontSize: 12, color: COLORS.text }}
            onMouseEnter={(e) => { e.currentTarget.style.background = COLORS.btnHover; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
          >
            {o.label}
          </div>
        ))}
        <button onClick={onCancel} style={{ ...typeBtnStyle, width: "100%", flexDirection: "row", marginTop: 8 }}>Cancel</button>
      </div>
    </>
  );
}

function ServiceRow({ icon, label, selected, onClick, expandable, expanded, onToggle, onAdd, onDropHere, onDragOverHere, onDragLeaveHere, isDragOver, onContextMenu }) {
  return (
    <div
      onClick={onClick}
      onContextMenu={onContextMenu}
      onDragOver={onDragOverHere}
      onDragLeave={onDragLeaveHere}
      onDrop={onDropHere}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        padding: "3px 10px",
        background: selected ? COLORS.btnActive : "transparent",
        cursor: "pointer",
        borderBottom: isDragOver ? "2px solid " + COLORS.accent : "2px solid transparent",
        boxSizing: "border-box",
      }}
    >
      {expandable ? (
        <span onClick={(e) => { e.stopPropagation(); onToggle(); }} style={{ display: "flex" }}>
          <Chevron open={expanded} />
        </span>
      ) : (
        <span style={{ width: 10, flexShrink: 0 }} />
      )}
      <span style={ICON_SLOT_STYLE}>{icon}</span>
      <span style={{ flex: 1 }}>{label}</span>
      {onAdd && (
        <span onClick={(e) => { e.stopPropagation(); onAdd(); }} style={{ opacity: 0.6, display: "flex" }} title="Add">
          <PlusIcon />
        </span>
      )}
    </div>
  );
}

function PartRow({ o, depth, ctx }) {
  const isDragOver = ctx.dragOverKey === o.id;
  return (
    <div
      draggable={!ctx.playMode}
      onDragStart={() => { ctx.dragPartIdRef.current = o.id; }}
      onDragEnd={() => { ctx.dragPartIdRef.current = null; ctx.setDragOverKey(null); }}
      onDragOver={(e) => { e.preventDefault(); if (ctx.dragOverKey !== o.id) ctx.setDragOverKey(o.id); }}
      onDragLeave={() => ctx.setDragOverKey((k) => (k === o.id ? null : k))}
      onDrop={(e) => {
        e.preventDefault();
        if (ctx.dragPartIdRef.current != null) {
          ctx.reorderParts(ctx.dragPartIdRef.current, o.id);
          ctx.dragPartIdRef.current = null;
        }
        ctx.setDragOverKey(null);
      }}
      onClick={() => !ctx.playMode && ctx.selectObject(o.id)}
      onDoubleClick={() => !ctx.playMode && ctx.setRenamingId(o.id)}
      onContextMenu={(e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!ctx.playMode) ctx.setContextMenu({ x: e.clientX, y: e.clientY, target: { kind: "part", id: o.id } });
      }}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        padding: `3px 10px 3px ${10 + depth * 20}px`,
        background: o.id === ctx.selectedId ? COLORS.btnActive : "transparent",
        cursor: ctx.playMode ? "default" : "grab",
        borderBottom: isDragOver ? "2px solid " + COLORS.accent : "2px solid transparent",
        boxSizing: "border-box",
      }}
    >
      <span style={{ width: 10, flexShrink: 0 }} />
      <span style={ICON_SLOT_STYLE}>
        <span style={{ width: 9, height: 9, borderRadius: 2, background: o.color, border: "1px solid rgba(255,255,255,0.3)" }} />
      </span>
      {ctx.renamingId === o.id ? (
        <input
          autoFocus
          defaultValue={o.name}
          onBlur={(e) => { ctx.setName(o.id, e.target.value || o.name); ctx.setRenamingId(null); }}
          onKeyDown={(e) => { if (e.key === "Enter") e.target.blur(); }}
          style={{ background: "#1c1c1c", color: COLORS.text, border: "1px solid " + COLORS.accent, fontSize: 12, width: "100%" }}
        />
      ) : (
        <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{o.name}</span>
      )}
      <span
        onClick={(e) => { e.stopPropagation(); if (!ctx.playMode) ctx.setAddMenuTarget({ service: "Workspace", parentId: null }); }}
        style={{ opacity: 0.6, display: "flex" }}
        title="Add"
      >
        <PlusIcon />
      </span>
      <span
        onClick={(e) => { e.stopPropagation(); if (!ctx.playMode) ctx.deleteObject(o.id); }}
        style={{ opacity: 0.5, display: "flex" }}
        title="Delete"
      >
        <TrashIcon />
      </span>
    </div>
  );
}

function ExtraTree({ nodes, service, depth, ctx }) {
  return (
    <>
      {nodes.map((node) => {
        const nestedParts = (node.type === "folder" || node.type === "model") ? ctx.objects.filter((o) => o.parentExtraId === node.id) : [];
        return (
          <React.Fragment key={node.id}>
            <ExtraRow node={node} service={service} depth={depth} ctx={ctx} hasExtraChildren={nestedParts.length > 0} />
            {ctx.addMenuTarget && ctx.addMenuTarget.service === service && ctx.addMenuTarget.parentId === node.id && (
              <AddMenuRow
                depth={depth + 1}
                types={getAllowedTypes(service, node, ctx.mode)}
                onPick={(type) => (type === "humanoidrootpart" ? ctx.insertHumanoidRootPart(node.id, service) : ctx.addExtraNode(service, node.id, type))}
                onCancel={() => ctx.setAddMenuTarget(null)}
              />
            )}
            {ctx.expandedExtra[node.id] && (
              <>
                {nestedParts.map((o) => <PartRow key={o.id} o={o} depth={depth + 1} ctx={ctx} />)}
                {node.children.length > 0 && <ExtraTree nodes={node.children} service={service} depth={depth + 1} ctx={ctx} />}
              </>
            )}
          </React.Fragment>
        );
      })}
    </>
  );
}

function ExtraRow({ node, service, depth, ctx, hasExtraChildren }) {
  const isSelected = ctx.selectedExtra && ctx.selectedExtra.id === node.id;
  const hasChildren = node.children.length > 0 || !!hasExtraChildren;
  const NodeIcon = (TYPE_META[node.type] && TYPE_META[node.type].Icon) || GuiPartIcon;
  const isDragOver = ctx.dragOverKey === node.id;
  return (
    <div
      draggable={!ctx.playMode}
      onDragStart={(e) => { e.stopPropagation(); ctx.dragExtraRef.current = { service, id: node.id }; }}
      onDragEnd={() => { ctx.dragExtraRef.current = null; ctx.setDragOverKey(null); }}
      onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); if (ctx.dragOverKey !== node.id) ctx.setDragOverKey(node.id); }}
      onDragLeave={() => ctx.setDragOverKey((k) => (k === node.id ? null : k))}
      onDrop={(e) => {
        e.preventDefault();
        e.stopPropagation();
        if (ctx.dragExtraRef.current) {
          ctx.moveExtraNode(ctx.dragExtraRef.current.service, ctx.dragExtraRef.current.id, service, node.id);
          ctx.dragExtraRef.current = null;
        } else if (ctx.dragPartIdRef.current != null && (node.type === "folder" || node.type === "model")) {
          ctx.movePartToContainer(ctx.dragPartIdRef.current, node.id);
          ctx.dragPartIdRef.current = null;
        }
        ctx.setDragOverKey(null);
      }}
      onClick={() => !ctx.playMode && ctx.selectExtra(service, node.id)}
      onDoubleClick={() => !ctx.playMode && ctx.setRenamingExtraId(node.id)}
      onContextMenu={(e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!ctx.playMode) ctx.setContextMenu({ x: e.clientX, y: e.clientY, target: { kind: "extra", service, id: node.id } });
      }}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 6,
        padding: `3px 10px 3px ${10 + depth * 20}px`,
        background: isSelected ? COLORS.btnActive : "transparent",
        cursor: ctx.playMode ? "default" : "grab",
        borderBottom: isDragOver ? "2px solid " + COLORS.accent : "2px solid transparent",
        boxSizing: "border-box",
      }}
    >
      {hasChildren ? (
        <span onClick={(e) => { e.stopPropagation(); ctx.toggleExpandedExtra(node.id); }} style={{ display: "flex" }}>
          <Chevron open={!!ctx.expandedExtra[node.id]} />
        </span>
      ) : (
        <span style={{ width: 10, flexShrink: 0 }} />
      )}
      <span style={ICON_SLOT_STYLE}><NodeIcon /></span>
      {node.props && node.props.color && (
        <span style={{ width: 8, height: 8, borderRadius: 2, background: node.props.color, flexShrink: 0, border: "1px solid rgba(255,255,255,0.3)" }} />
      )}
      {ctx.renamingExtraId === node.id ? (
        <input
          autoFocus
          defaultValue={node.name}
          onBlur={(e) => { ctx.renameExtraNode(service, node.id, e.target.value || node.name); ctx.setRenamingExtraId(null); }}
          onKeyDown={(e) => { if (e.key === "Enter") e.target.blur(); }}
          style={{ background: "#1c1c1c", color: COLORS.text, border: "1px solid " + COLORS.accent, fontSize: 12, width: "100%" }}
        />
      ) : (
        <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{node.name}</span>
      )}
      <span
        onClick={(e) => { e.stopPropagation(); if (!ctx.playMode) ctx.setAddMenuTarget({ service, parentId: node.id }); }}
        style={{ opacity: 0.6, display: "flex" }}
        title="Add"
      >
        <PlusIcon />
      </span>
      <span
        onClick={(e) => { e.stopPropagation(); if (!ctx.playMode) ctx.deleteExtraNode(service, node.id); }}
        style={{ opacity: 0.5, display: "flex" }}
        title="Delete"
      >
        <TrashIcon />
      </span>
    </div>
  );
}

function AddMenuRow({ depth, types, onPick, onCancel }) {
  return (
    <div style={{ padding: `6px 10px 6px ${10 + depth * 20}px`, background: "#1c1c1c" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4, alignItems: "center" }}>
        {types.length === 0 && <span style={{ fontSize: 11, color: COLORS.textMuted }}>Nothing can be added here.</span>}
        {types.map((t) => {
          const { label, Icon } = TYPE_META[t];
          return (
            <button key={t} onClick={() => onPick(t)} title={label} style={typeBtnStyle}>
              <Icon size={14} />
              <span style={{ fontSize: 9, whiteSpace: "nowrap" }}>{label}</span>
            </button>
          );
        })}
        <button onClick={onCancel} title="Cancel" style={{ ...typeBtnStyle, marginLeft: "auto" }}>✕</button>
      </div>
    </div>
  );
}

const typeBtnStyle = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: 2,
  width: 48,
  background: COLORS.btn,
  border: "1px solid " + COLORS.border,
  color: COLORS.text,
  padding: "4px 2px",
  borderRadius: 3,
  cursor: "pointer",
};


const SERVICE_INFO = {
  Workspace: "Contains everything visible in your game — parts, the camera, and the baseplate.",
  StarterGui: "Only holds Gui instances — the screen UI copied to every player when they join.",
  StarterPlayer: "Where you set up the player character and test scripts. Parts kept here aren't spawned into Workspace — they're just stored, ready for testing.",
  Storage: "Stores anything — Models, Scripts, Values — kept around locally. Not visible in Workspace until something moves it there.",
};

function PropField({ label, children }) {
  return (
    <div>
      <div style={{ color: COLORS.textMuted, marginBottom: 3 }}>{label}</div>
      {children}
    </div>
  );
}

function Vec3Field({ label, values, onChange, disabled, step, min }) {
  return (
    <PropField label={label}>
      <div style={{ display: "flex", gap: 5 }}>
        {["x", "y", "z"].map((axis) => (
          <div key={axis} style={{ flex: 1, display: "flex", alignItems: "center", background: "#1c1c1c", border: "1px solid " + COLORS.border, borderRadius: 3, overflow: "hidden" }}>
            <span style={{ padding: "0 5px", color: AXIS_COLOR[axis], fontWeight: 700, fontSize: 10 }}>{axis.toUpperCase()}</span>
            <input
              type="number"
              step={step}
              min={min}
              disabled={disabled}
              value={values[axis]}
              onChange={(e) => onChange(axis, e.target.value)}
              style={{ width: "100%", background: "transparent", border: "none", color: COLORS.text, fontSize: 11, padding: "4px 3px", outline: "none" }}
            />
          </div>
        ))}
      </div>
    </PropField>
  );
}

const inputStyle = {
  width: "100%",
  background: "#1c1c1c",
  border: "1px solid " + COLORS.border,
  borderRadius: 3,
  color: COLORS.text,
  fontSize: 12,
  padding: "5px 7px",
  boxSizing: "border-box",
};

// ===================== Main Hub =====================

/*
  ez studio Main Hub (recoded)
  - Projects are kept with a safe storage helper: it uses localStorage when the browser allows it
    and quietly falls back to in-memory storage when it doesn't (e.g. sandboxed previews), so
    creating / deleting projects can never crash the hub.
  - Keep this file beside studio-editor.jsx.
*/

const HUB_COLORS = {
  center: "#2b2b2b",
  panel: "#252526",
  panelHover: "#313133",
  border: "#3e3e42",
  text: "#ffffff",
  muted: "#a8a8a8",
  black: "#000000",
  accent: "#3399ff",
  danger: "#d9534f",
};

const EZ_STUDIO_LOGO = "data:image/png;base64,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";

// ----------------------------- safe storage -----------------------------

const PROJECTS_KEY = "ez-studio-projects";
const memoryStore = {};

const hubStorage = {
  get(key) {
    try {
      const v = window.localStorage.getItem(key);
      if (v != null) return v;
    } catch (e) {
      /* storage blocked — fall through to memory */
    }
    return memoryStore[key] != null ? memoryStore[key] : null;
  },
  set(key, value) {
    memoryStore[key] = value;
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      /* storage blocked — memory copy above still works for this session */
    }
  },
};

// remove the autosaved project contents that belong to a deleted project
function removeProjectData(id) {
  const key = "ez-studio-project-data:" + id;
  delete memoryStore[key];
  try { window.localStorage.removeItem(key); } catch (e) { /* blocked */ }
  try { if (window.storage && window.storage.delete) Promise.resolve(window.storage.delete(key)).catch(() => {}); } catch (e) { /* ignore */ }
}

function loadProjects() {
  try {
    const parsed = JSON.parse(hubStorage.get(PROJECTS_KEY) || "[]");
    return Array.isArray(parsed) ? parsed.filter((p) => p && p.id && p.name) : [];
  } catch (e) {
    return [];
  }
}

function persistProjects(list) {
  hubStorage.set(PROJECTS_KEY, JSON.stringify(list));
}

// ----------------------------- icons -----------------------------

const HubIcon = ({ children, size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const GearGlyph = () => (
  <HubIcon>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
  </HubIcon>
);

const HelpGlyph = () => (
  <HubIcon>
    <circle cx="12" cy="12" r="9" />
    <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7M12 17h.01" />
  </HubIcon>
);

const HubPlusIcon = () => (
  <HubIcon size={26}>
    <path d="M12 5v14M5 12h14" />
  </HubIcon>
);

const ProjectGlyph = () => (
  <HubIcon size={22}>
    <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z" />
    <path d="m4 7.5 8 4.5 8-4.5M12 12v9" />
  </HubIcon>
);

// ----------------------------- shared bits -----------------------------

const iconButtonStyle = {
  width: 38,
  height: 38,
  display: "grid",
  placeItems: "center",
  background: "transparent",
  border: "1px solid transparent",
  borderRadius: 6,
  color: "#ffffff",
  cursor: "pointer",
};

const ghostButtonStyle = {
  padding: "8px 14px",
  borderRadius: 6,
  border: `1px solid ${HUB_COLORS.border}`,
  background: "transparent",
  color: HUB_COLORS.text,
  cursor: "pointer",
  fontSize: 13,
};

const primaryButtonStyle = {
  padding: "8px 16px",
  borderRadius: 6,
  border: `1px solid ${HUB_COLORS.accent}`,
  background: HUB_COLORS.accent,
  color: "#ffffff",
  cursor: "pointer",
  fontSize: 13,
  fontWeight: 600,
};

function HubButton({ style, hoverStyle, children, ...rest }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      {...rest}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ ...style, ...(hover ? hoverStyle : null) }}
    >
      {children}
    </button>
  );
}

function Modal({ title, children, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.6)", display: "grid", placeItems: "center", zIndex: 10000 }}
    >
      <div style={{ width: "min(480px, calc(100% - 32px))", background: HUB_COLORS.panel, border: `1px solid ${HUB_COLORS.border}`, borderRadius: 10, boxShadow: "0 20px 70px rgba(0,0,0,.55)", overflow: "hidden" }}>
        <div style={{ padding: "14px 18px", borderBottom: `1px solid ${HUB_COLORS.border}`, display: "flex", alignItems: "center" }}>
          <strong style={{ fontSize: 15 }}>{title}</strong>
          <button onClick={onClose} aria-label="Close" style={{ marginLeft: "auto", background: "transparent", border: 0, color: HUB_COLORS.muted, fontSize: 22, lineHeight: 1, cursor: "pointer" }}>
            ×
          </button>
        </div>
        <div style={{ padding: 20 }}>{children}</div>
      </div>
    </div>
  );
}

const modalTextStyle = { margin: 0, color: HUB_COLORS.muted, fontSize: 13, lineHeight: 1.6 };

// ----------------------------- hub home -----------------------------

function MainHubHome({ onOpenEditor }) {
  const [projects, setProjects] = useState(loadProjects);
  const [showCreate, setShowCreate] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [showHelp, setShowHelp] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);

  const getUnnamedName = (list) => {
    let n = 0;
    while (list.some((p) => p.name === `Unnamed ${n}`)) n++;
    return `Unnamed ${n}`;
  };

  const updateProjects = (next) => {
    setProjects(next);
    persistProjects(next);
  };

  // picking the game type creates the project and opens the matching editor straight away
  const createProject = (mode) => {
    const name = projectName.trim() || getUnnamedName(projects);
    const project = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, name, mode, createdAt: Date.now() };
    updateProjects([...projects, project]);
    setProjectName("");
    setShowCreate(false);
    onOpenEditor(project);
  };

  const confirmDelete = () => {
    if (pendingDelete) {
      removeProjectData(pendingDelete.id);
      updateProjects(projects.filter((p) => p.id !== pendingDelete.id));
    }
    setPendingDelete(null);
  };

  return (
    <div style={{ minHeight: "100vh", width: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", background: HUB_COLORS.center, color: HUB_COLORS.text, fontFamily: '"Segoe UI", Inter, system-ui, sans-serif' }}>
      <header style={{ height: 58, flexShrink: 0, display: "flex", alignItems: "center", padding: "0 28px", background: HUB_COLORS.black, borderBottom: "1px solid #202020" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <img src={EZ_STUDIO_LOGO} alt="ez studio logo" style={{ width: 38, height: 38, objectFit: "contain" }} />
          <div>
            <div style={{ fontSize: 15, fontWeight: 700 }}>ez studio</div>
            <div style={{ fontSize: 10, letterSpacing: 1 }}>MAIN HUB</div>
          </div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 4 }}>
          <HubButton title="Help" onClick={() => setShowHelp(true)} style={iconButtonStyle} hoverStyle={{ background: HUB_COLORS.panelHover }}>
            <HelpGlyph />
          </HubButton>
          <HubButton title="Settings" onClick={() => setShowSettings(true)} style={iconButtonStyle} hoverStyle={{ background: HUB_COLORS.panelHover }}>
            <GearGlyph />
          </HubButton>
        </div>
      </header>

      <main style={{ width: "min(1050px, calc(100% - 48px))", margin: "0 auto", padding: "48px 0 64px", flex: 1, boxSizing: "border-box" }}>
        <section style={{ marginBottom: 36 }}>
          <img src={EZ_STUDIO_LOGO} alt="" style={{ width: 120, height: 100, objectFit: "contain", display: "block", marginBottom: 14 }} />
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 1.4 }}>welcome to</div>
          <h1 style={{ margin: "8px 0", fontSize: 40, lineHeight: 1.1, letterSpacing: -0.8 }}>ez studio</h1>
          <p style={{ margin: 0, fontSize: 14, color: HUB_COLORS.muted }}>the easiest studio you can use</p>
        </section>

        <section style={{ marginBottom: 34 }}>
          <HubButton
            onClick={() => setShowCreate(true)}
            style={{ width: "100%", minHeight: 94, display: "flex", alignItems: "center", gap: 18, padding: "20px 24px", textAlign: "left", background: HUB_COLORS.panel, border: `1px solid ${HUB_COLORS.accent}`, borderRadius: 10, color: HUB_COLORS.text, cursor: "pointer" }}
            hoverStyle={{ background: HUB_COLORS.panelHover }}
          >
            <span style={{ display: "flex", color: HUB_COLORS.accent }}>
              <HubPlusIcon />
            </span>
            <span style={{ fontSize: 18, fontWeight: 650 }}>Create New Project</span>
          </HubButton>
        </section>

        <section>
          <div style={{ fontSize: 13, fontWeight: 650, marginBottom: 10 }}>Projects</div>
          <div style={{ background: HUB_COLORS.panel, border: `1px solid ${HUB_COLORS.border}`, borderRadius: 10, padding: 8, minHeight: 110 }}>
            {projects.length === 0 ? (
              <div style={{ minHeight: 110, display: "grid", placeItems: "center", color: HUB_COLORS.muted, fontSize: 13 }}>
                No projects yet. Create one to get started.
              </div>
            ) : (
              projects.map((project, i) => (
                <div
                  key={project.id}
                  style={{ display: "flex", alignItems: "center", gap: 14, padding: 13, borderTop: i === 0 ? "none" : `1px solid ${HUB_COLORS.border}` }}
                >
                  <span style={{ display: "flex", color: HUB_COLORS.accent }}>
                    <ProjectGlyph />
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{project.name}</span>
                      <span style={{ fontSize: 10, fontWeight: 700, padding: "2px 6px", borderRadius: 4, border: `1px solid ${HUB_COLORS.border}`, color: HUB_COLORS.muted }}>
                        {(project.mode || "3d").toUpperCase()}
                      </span>
                    </div>
                    <div style={{ fontSize: 11, color: HUB_COLORS.muted, marginTop: 3 }}>
                      Created {new Date(project.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <HubButton onClick={() => onOpenEditor(project)} style={primaryButtonStyle} hoverStyle={{ filter: "brightness(1.12)" }}>
                    Edit
                  </HubButton>
                  <HubButton onClick={() => setPendingDelete(project)} style={ghostButtonStyle} hoverStyle={{ borderColor: HUB_COLORS.danger, color: HUB_COLORS.danger }}>
                    Delete
                  </HubButton>
                </div>
              ))
            )}
          </div>
        </section>
      </main>

      <footer style={{ padding: "14px 28px", borderTop: `1px solid ${HUB_COLORS.border}`, background: HUB_COLORS.black, color: HUB_COLORS.muted, fontSize: 11, display: "flex", justifyContent: "space-between" }}>
        <span>ez studio Main Hub</span>
        <span>{projects.length} project{projects.length === 1 ? "" : "s"}</span>
      </footer>

      {showCreate && (
        <Modal title="Create New Project" onClose={() => setShowCreate(false)}>
          <label style={{ display: "block", color: HUB_COLORS.muted, fontSize: 12, marginBottom: 8 }}>Project name</label>
          <input
            autoFocus
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder={getUnnamedName(projects)}
            maxLength={60}
            style={{ width: "100%", boxSizing: "border-box", padding: "11px 12px", borderRadius: 6, border: `1px solid ${HUB_COLORS.border}`, outline: "none", background: "#1b1b1c", color: HUB_COLORS.text, fontSize: 14 }}
          />
          <div style={{ color: HUB_COLORS.muted, fontSize: 11, marginTop: 8 }}>
            Leave it empty and it will be called <strong>{getUnnamedName(projects)}</strong>.
          </div>

          <div style={{ fontSize: 13, fontWeight: 650, margin: "22px 0 10px" }}>Is it a 2D or a 3D game?</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[
              { mode: "2d", title: "2D game", text: "Layers, a draggable camera, and a GUI-style world", glyph: "▤" },
              { mode: "3d", title: "3D game", text: "Workspace, lighting, parts, rigs and a player", glyph: "🧊" },
            ].map((choice) => (
              <HubButton
                key={choice.mode}
                onClick={() => createProject(choice.mode)}
                style={{ textAlign: "left", padding: 16, borderRadius: 10, border: `1px solid ${HUB_COLORS.border}`, background: "#1b1b1c", color: HUB_COLORS.text, cursor: "pointer", display: "flex", flexDirection: "column", gap: 6 }}
                hoverStyle={{ borderColor: HUB_COLORS.accent, background: HUB_COLORS.panelHover }}
              >
                <span style={{ fontSize: 26, lineHeight: 1 }}>{choice.glyph}</span>
                <span style={{ fontSize: 15, fontWeight: 700 }}>{choice.title}</span>
                <span style={{ fontSize: 11, color: HUB_COLORS.muted, lineHeight: 1.4 }}>{choice.text}</span>
              </HubButton>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 18 }}>
            <button onClick={() => setShowCreate(false)} style={ghostButtonStyle}>Cancel</button>
          </div>
        </Modal>
      )}

      {pendingDelete && (
        <Modal title="Delete project?" onClose={() => setPendingDelete(null)}>
          <p style={modalTextStyle}>
            "{pendingDelete.name}" will be removed from your project list. This can't be undone.
          </p>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 20 }}>
            <button onClick={() => setPendingDelete(null)} style={ghostButtonStyle}>Cancel</button>
            <button onClick={confirmDelete} style={{ ...primaryButtonStyle, background: HUB_COLORS.danger, borderColor: HUB_COLORS.danger }}>Delete</button>
          </div>
        </Modal>
      )}

      {showHelp && (
        <Modal title="Help" onClose={() => setShowHelp(false)}>
          <p style={modalTextStyle}>
            Create a project, choose whether it's a 2D or 3D game, and the matching editor opens. Press <strong>Edit</strong> on a project to come back to it — your work is autosaved. Inside the studio use
            <strong> File → Save Project</strong> to download your work as a zip and <strong>File → Load Project</strong> to bring it back.
          </p>
        </Modal>
      )}

      {showSettings && (
        <Modal title="Settings" onClose={() => setShowSettings(false)}>
          <p style={modalTextStyle}>Application-wide settings will go here.</p>
        </Modal>
      )}
    </div>
  );
}

// ----------------------------- app shell -----------------------------

export default function MainHub() {
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    document.title = activeProject ? `${activeProject.name} — ez studio` : "ez studio — Main Hub";
  }, [activeProject]);

  if (activeProject) {
    return (
      <div style={{ width: "100vw", height: "100vh", overflow: "hidden" }}>
        <StudioEditor key={activeProject.id} projectName={activeProject.name} projectId={activeProject.id} mode={activeProject.mode || "3d"} onExit={() => setActiveProject(null)} />
      </div>
    );
  }

  return <MainHubHome onOpenEditor={setActiveProject} />;
}
