"use client";
import React, { useEffect, useRef, useState } from "react";

export default function Sidebar({
  macro,
  setMacro,
  setSelectedCountries,
  selectedCountries,
  customer1,
  setCustomer1,
  customer2,
  setCustomer2,
  onBasicSearch,
  onAdvanceSearch,
  partnerName,
  setPartnerName,
  setData,
  setAdvancedData,
  setShowAdvanced,
}) {
  const [countries, setCountries] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const dropdownRef = useRef(null);

  // Fetch countries
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=name"
        );
        const json = await res.json();
        setCountries(json.map((c) => c.name.common).sort());
      } catch {
        setCountries([]);
      }
    };
    fetchCountries();
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (!dropdownRef.current?.contains(e.target)) setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div>
      <aside className="w-72 bg-white border-r border-gray-200 p-6 fixed inset-y-0 shadow-sm">
        <h2 className="text-xl font-semibold mb-6 text-gray-800">
          Source Selector
        </h2>

        {/* Macro Selector */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-3 text-gray-700">
            Choose Source Macro:
          </label>

          <div className="grid grid-cols-3 gap-2">
            {["Country", "Customer", "Project"].map((m) => (
              <button
                key={m}
                onClick={() => {
                  setMacro(m);
                  setSelectedCountries([]);
                  setCustomer1("");
                  setCustomer2("");
                  setPartnerName("");
                }}
                className={`py-2 text-sm rounded-lg border transition-all ${
                  macro === m
                    ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                    : "bg-gray-50 text-gray-700 border-gray-300 hover:bg-gray-100"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* COUNTRY UI */}
        {macro === "Country" && (
          <div className="mb-6" ref={dropdownRef}>
            <label className="block text-sm font-medium mb-2 text-gray-700">
              Select Country (max 2):
            </label>

            <div
              className="border rounded-lg px-3 py-2 text-sm bg-gray-50 cursor-pointer flex justify-between items-center hover:bg-gray-100"
              onClick={() => setDropdownOpen((p) => !p)}
            >
              <span>
                {selectedCountries.length
                  ? selectedCountries.join(", ")
                  : "Choose Country..."}
              </span>
              <span className="text-gray-500">{dropdownOpen ? "▲" : "▼"}</span>
            </div>

            {dropdownOpen && (
              <div className="absolute bg-white border mt-1 w-60 rounded-lg shadow-lg max-h-56 overflow-y-auto z-10">
                <input
                  type="text"
                  placeholder="Search country..."
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  className="w-full border-b p-2 text-sm focus:outline-none"
                />

                {countries
                  .filter((c) =>
                    c.toLowerCase().includes(searchText.toLowerCase())
                  )
                  .map((c) => (
                    <label
                      key={c}
                      className="flex items-center px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer gap-2"
                    >
                      <input
                        type="checkbox"
                        checked={selectedCountries.includes(c)}
                        onChange={() => {
                          if (selectedCountries.includes(c)) {
                            setSelectedCountries(
                              selectedCountries.filter((x) => x !== c)
                            );
                          } else if (selectedCountries.length < 2) {
                            setSelectedCountries([...selectedCountries, c]);
                          } else {
                            alert("Max 2 countries allowed");
                          }
                        }}
                      />
                      {c}
                    </label>
                  ))}
              </div>
            )}
          </div>
        )}

        {/* CUSTOMER UI */}
        {macro === "Customer" && (
          <div className="mb-6 space-y-3">
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">
                Customer Name 1:
              </label>
              <input
                className="w-full border rounded-lg px-3 py-2 text-sm bg-gray-50 focus:outline-blue-500"
                placeholder="e.g., Alliander"
                value={customer1}
                onChange={(e) => {
                  const v = e.target.value;
                  if (
                    v.trim().toLowerCase() === customer2.trim().toLowerCase() ||
                    v.trim().toLowerCase() === partnerName.trim().toLowerCase()
                  ) {
                    alert("Customer 1 must be unique.");
                    return;
                  }
                  setCustomer1(v);
                  setData([]);
                  setAdvancedData([]);
                  setShowAdvanced(false);
                }}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">
                Customer Name 2 (optional):
              </label>
              <input
                className="w-full border rounded-lg px-3 py-2 text-sm bg-gray-50 focus:outline-blue-500 disabled:bg-gray-200"
                placeholder="e.g., Enel"
                value={customer2}
                onChange={(e) => {
                  const v = e.target.value;
                  if (
                    v.trim().toLowerCase() === customer1.trim().toLowerCase() ||
                    v.trim().toLowerCase() === partnerName.trim().toLowerCase()
                  ) {
                    alert("Customer names must be unique.");
                    return;
                  }
                  setCustomer2(v);
                  setData([]);
                  setAdvancedData([]);
                  setShowAdvanced(false);
                }}
                disabled={!!partnerName.trim()}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">
                Consortium Partner:
              </label>
              <input
                className="w-full border rounded-lg px-3 py-2 text-sm bg-gray-50 focus:outline-blue-500 disabled:bg-gray-200"
                placeholder="e.g., Schneider"
                value={partnerName}
                onChange={(e) => {
                  const v = e.target.value;
                  if (
                    v.trim().toLowerCase() === customer1.trim().toLowerCase() ||
                    v.trim().toLowerCase() === customer2.trim().toLowerCase()
                  ) {
                    alert("Partner must be unique.");
                    return;
                  }
                  setPartnerName(v);
                  setData([]);
                  setAdvancedData([]);
                  setShowAdvanced(false);
                }}
                disabled={!!customer1.trim() && !!customer2.trim()}
              />

              {customer1.trim() && customer2.trim() && (
                <p className="text-xs text-red-600">
                  Both customers selected — Partner disabled.
                </p>
              )}
            </div>
          </div>
        )}

        {/* SEARCH BUTTONS */}
        <div className="mt-8 flex flex-col gap-3">
          <button
            onClick={onBasicSearch}
            className="bg-blue-600 text-white rounded-lg py-2 font-semibold text-sm hover:bg-blue-700 transition"
          >
            Basic Search
          </button>

          <button
            onClick={onAdvanceSearch}
            className="bg-gray-600 text-white rounded-lg py-2 font-semibold text-sm hover:bg-gray-700 transition"
          >
            Advance Search
          </button>
        </div>
      </aside>
    </div>
  );
}
