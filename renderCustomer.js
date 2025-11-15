"use client";
import React from "react";
import SeverityDot from "../Common/SeverityDot";
import { capitalizeWords } from "../Common/Utils";

export function renderCustomer({
  content,
  index,
  expandedSections,
  setExpandedSections,
}) {
  if (!content || !content.results) {
    return (
      <p style={{ textAlign: "center", color: "#555" }}>
        No customer results found.
      </p>
    );
  }

  const categoryKey = `cust-cat-${index}`;
  const isExpanded = expandedSections[categoryKey];
  const toggleExpand = () =>
    setExpandedSections((prev) => ({
      ...prev,
      [categoryKey]: !isExpanded,
    }));

  const isInvolvementCategory =
    content.category.trim().toLowerCase() ===
    "involvement in environmental and or human rights breaches".toLowerCase();

  // ✅ Helper: checks for valid data (non-empty, non-N/A, non-null)
  const isValid = (val) => {
    if (!val) return false;
    if (typeof val === "string" && val.trim() === "") return false;
    const invalidValues = ["n/a", "na", "none", "-", "null", "undefined"];
    return !invalidValues.includes(val.trim().toLowerCase());
  };

  // ✅ Helper: check if a subcategory has any valid data
  const hasValidData = (result) => {
    if (result.metrics) {
      for (const m of Object.values(result.metrics)) {
        if (Object.values(m).some(isValid)) return true;
      }
    }
    if (result.analysis) {
      for (const arr of Object.values(result.analysis)) {
        if (Array.isArray(arr)) {
          const validItems = arr.some((item) =>
            typeof item === "string"
              ? isValid(item)
              : item && Object.values(item).some(isValid)
          );
          if (validItems) return true;
        }
      }
    }
    if (Array.isArray(result.sources) && result.sources.some(isValid)) return true;
    return false;
  };

  return (

    <div>


      <div
        key={categoryKey}
        style={{
          border: "1px solid #ddd",
          borderRadius: 8,
          marginBottom: 16,
          backgroundColor: "#fff",
        }}
      >
        {/* CATEGORY HEADER */}
        <div
          onClick={toggleExpand}
          style={{
            cursor: "pointer",
            padding: "10px 14px",
            borderRadius: 8,
            display: "flex",
            justifyContent: "space-between",
            fontWeight: 600,
            backgroundColor: "#f9fafb",
          }}
        >
          <span>
            <SeverityDot level={content.overall_severity} />{" "}
            {capitalizeWords(content.category)}
          </span>
          <span>{isExpanded ? "▲" : "▼"}</span>
        </div>

        {/* CATEGORY CONTENT */}
        {isExpanded && (
          <div style={{ padding: "12px 18px" }}>
            {content.results
              .filter(hasValidData)
              .map((result, rIndex) => {
                const subKey = `${categoryKey}-sub-${rIndex}`;
                const subOpen = expandedSections[subKey];
                const toggleSub = () =>
                  setExpandedSections((prev) => ({
                    ...prev,
                    [subKey]: !subOpen,
                  }));

                if (!isInvolvementCategory) {
                  // === Sustainability Maturityl ===
                  return (
                    <div key={subKey} style={{ marginBottom: 14 }}>
                      <div
                        onClick={toggleSub}
                        style={{
                          fontWeight: "600",
                          cursor: "pointer",
                          display: "flex",
                          justifyContent: "space-between",
                          backgroundColor: "#f1f5f9",
                          padding: "8px 10px",
                          borderRadius: 6,
                        }}
                      >
                        <span>
                          <SeverityDot level={result.overall_severity} />{" "}
                          {capitalizeWords(result.sub_category)}
                        </span>
                        <span>{subOpen ? "▲" : "▼"}</span>
                      </div>

                      {subOpen && (
                        <div
                          style={{
                            marginLeft: 20,
                            marginTop: 8,
                            background: "#fff",
                            padding: "8px 10px",
                            borderRadius: 6,
                            borderLeft: "3px solid #ddd",
                          }}
                        >
                          {/* Metrics */}
                          {result.metrics &&
                            Object.entries(result.metrics).map(([key, m], i) => {
                              const validFields = Object.entries(m).filter(([_, v]) =>
                                isValid(v)
                              );
                              if (validFields.length === 0) return null;

                              return (
                                <div
                                  key={`${subKey}-m-${i}`}
                                  style={{ marginBottom: 12 }}
                                >
                                  <strong>{capitalizeWords(key)}:</strong>
                                  <div style={{ marginLeft: 10 }}>
                                    {isValid(m.query) && (
                                      <div>
                                        <strong>Query:</strong> {m.query}
                                      </div>
                                    )}
                                    {isValid(m.result) && (
                                      <div>
                                        <strong>Result:</strong> {m.result}
                                      </div>
                                    )}
                                    {isValid(m.reasoning) && (
                                      <div>
                                        <strong>Reasoning:</strong> {m.reasoning}
                                      </div>
                                    )}
                                    {isValid(m.risk_level) && (
                                      <div>
                                        <strong>Risk Level:</strong> {m.risk_level}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              );
                            })}

                          {/* ✅ Sources Dropdown (collapsible by default) */}
                          {Array.isArray(result.sources) &&
                            result.sources.filter(isValid).length > 0 && (() => {
                              const sourceKey = `${subKey}-sources`;
                              const isSourceOpen = expandedSections[sourceKey] || false;
                              const toggleSources = () =>
                                setExpandedSections((prev) => ({
                                  ...prev,
                                  [sourceKey]: !isSourceOpen,
                                }));

                              return (
                                <div style={{ marginTop: 10 }}>
                                  <div
                                    onClick={toggleSources}
                                    style={{
                                      fontWeight: 600,
                                      cursor: "pointer",
                                      display: "flex",
                                      justifyContent: "space-between",
                                      backgroundColor: "#f9fafb",
                                      padding: "6px 8px",
                                      borderRadius: 6,
                                    }}
                                  >
                                    <span>Sources</span>
                                    <span>{isSourceOpen ? "▲" : "▼"}</span>
                                  </div>

                                  {isSourceOpen && (
                                    <ul
                                      style={{
                                        marginLeft: 16,
                                        marginTop: 6,
                                      }}
                                    >
                                      {result.sources
                                        .filter(isValid)
                                        .map((src, i) => (
                                          <li key={i}>
                                            <a
                                              href={src}
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              style={{ color: "#0070f3" }}
                                            >
                                              {src}
                                            </a>
                                          </li>
                                        ))}
                                    </ul>
                                  )}
                                </div>
                              );
                            })()}
                        </div>
                      )}
                    </div>
                  );
                }

                // === Involvement in Environmental or Human Rights ===
                return (
                  <div key={subKey} style={{ marginBottom: 14 }}>
                    <div
                      onClick={toggleSub}
                      style={{
                        fontWeight: "600",
                        cursor: "pointer",
                        display: "flex",
                        justifyContent: "space-between",
                        backgroundColor: "#f1f5f9",
                        padding: "8px 10px",
                        borderRadius: 6,
                      }}
                    >
                      <span>
                        <SeverityDot level={result.overall_severity} />{" "}
                        {capitalizeWords(result.sub_category)}
                      </span>
                      <span>{subOpen ? "▲" : "▼"}</span>
                    </div>

                    {subOpen && (
                      <div
                        style={{
                          marginLeft: 20,
                          marginTop: 8,
                          background: "#fff",
                          padding: "8px 10px",
                          borderRadius: 6,
                          borderLeft: "3px solid #ddd",
                        }}
                      >
                        {/* Analysis rendering */}
                        {result.analysis &&
                          Object.entries(result.analysis).map(([aKey, aVal]) => {
                            if (!Array.isArray(aVal) || aVal.length === 0) return null;
                            const readableKey = capitalizeWords(aKey.replace(/_/g, " "));

                            if (aKey === "associated_top_issues") {
                              const validIssues = aVal.filter(isValid);
                              if (validIssues.length === 0) return null;
                              return (
                                <div
                                  key={`${subKey}-a-${aKey}`}
                                  style={{ marginBottom: 12 }}
                                >
                                  <strong>{readableKey}:</strong>
                                  <ul
                                    style={{
                                      marginLeft: 16,
                                      marginTop: 6,
                                      listStyleType: "disc",
                                    }}
                                  >
                                    {validIssues.map((issue, i) => (
                                      <li key={i}>{issue}</li>
                                    ))}
                                  </ul>
                                </div>
                              );
                            }

                            const validItems = aVal.filter((item) =>
                              typeof item === "string"
                                ? isValid(item)
                                : item && Object.values(item).some(isValid)
                            );
                            if (validItems.length === 0) return null;

                            return (
                              <div
                                key={`${subKey}-a-${aKey}`}
                                style={{ marginBottom: 12 }}
                              >
                                <strong>{readableKey}:</strong>
                                <div style={{ marginLeft: 16, marginTop: 6 }}>
                                  {validItems.map((item, i) => {
                                    if (typeof item === "string")
                                      return <li key={i}>{item}</li>;

                                    const itemKey = `${subKey}-${aKey}-item-${i}`;
                                    const isItemOpen = expandedSections[itemKey] || false;
                                    const toggleItem = () =>
                                      setExpandedSections((prev) => ({
                                        ...prev,
                                        [itemKey]: !isItemOpen,
                                      }));

                                    const validEntries = Object.entries(item).filter(
                                      ([, v]) => isValid(v)
                                    );
                                    if (validEntries.length === 0) return null;

                                    return (
                                      <div
                                        key={itemKey}
                                        style={{
                                          border: "1px solid #eee",
                                          borderRadius: 6,
                                          marginBottom: 8,
                                          padding: "6px 8px",
                                          background: "#fafafa",
                                        }}
                                      >
                                        <div
                                          onClick={toggleItem}
                                          style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "center",
                                            cursor: "pointer",
                                            fontWeight: 500,
                                          }}
                                        >
                                          <div>
                                            {item.severity && (
                                              <>
                                                <SeverityDot level={item.severity} />{" "}
                                              </>
                                            )}
                                            {item.title || item.name || "Untitled"}
                                          </div>
                                          <div>{isItemOpen ? "▲" : "▼"}</div>
                                        </div>

                                        {isItemOpen && (
                                          <div style={{ marginLeft: 20, marginTop: 6 }}>
                                            {Object.entries(item)
                                              .filter(([k, v]) => isValid(v))
                                              .map(([k, v]) => {
                                                if (k === "title" || k === "severity") return null;
                                                if (k.includes("link")) {
                                                  return (
                                                    <div key={k}>
                                                      <strong>{capitalizeWords(k)}:</strong>{" "}
                                                      <a
                                                        href={v}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        style={{ color: "#0070f3" }}
                                                      >
                                                        {v}
                                                      </a>
                                                    </div>
                                                  );
                                                }
                                                return (
                                                  <div key={k}>
                                                    <strong>{capitalizeWords(k)}:</strong> {v}
                                                  </div>
                                                );
                                              })}
                                          </div>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            );
                          })}

                        {/* ✅ Sources Dropdown (collapsible by default) */}
                        {Array.isArray(result.sources) &&
                          result.sources.filter(isValid).length > 0 && (() => {
                            const sourceKey = `${subKey}-sources`;
                            const isSourceOpen = expandedSections[sourceKey] || false;
                            const toggleSources = () =>
                              setExpandedSections((prev) => ({
                                ...prev,
                                [sourceKey]: !isSourceOpen,
                              }));

                            return (
                              <div style={{ marginTop: 10 }}>
                                <div
                                  onClick={toggleSources}
                                  style={{
                                    fontWeight: 600,
                                    cursor: "pointer",
                                    display: "flex",
                                    justifyContent: "space-between",
                                    backgroundColor: "#f9fafb",
                                    padding: "6px 8px",
                                    borderRadius: 6,
                                  }}
                                >
                                  <span>Sources</span>
                                  <span>{isSourceOpen ? "▲" : "▼"}</span>
                                </div>

                                {isSourceOpen && (
                                  <ul
                                    style={{
                                      marginLeft: 16,
                                      marginTop: 6,
                                    }}
                                  >
                                    {result.sources
                                      .filter(isValid)
                                      .map((src, i) => (
                                        <li key={i}>
                                          <a
                                            href={src}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{ color: "#0070f3" }}
                                          >
                                            {src}
                                          </a>
                                        </li>
                                      ))}
                                  </ul>
                                )}
                              </div>
                            );
                          })()}
                      </div>
                    )}
                  </div>
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
}