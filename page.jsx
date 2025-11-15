"use client";
import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar/Sidebar";
import ResultsPanel from "./components/Results/ResultsPanel";

export default function Page() {
  const [macro, setMacro] = useState("Country");
  const [selectedCountries, setSelectedCountries] = useState([]);
  const [data, setData] = useState([]);
  const [advancedData, setAdvancedData] = useState([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [loading, setLoading] = useState(false);

  // customer
  const [customer1, setCustomer1] = useState("");
  const [customer2, setCustomer2] = useState("");
  const [partnerName, setPartnerName] = useState("");

  // project placeholder
  const [projectName, setProjectName] = useState("");

  // --- Helpers for Country data ---
  const fetchCountryData = async (country, type = "basic") => {
    try {
      const suffix = type === "advanced" ? "_advanced" : "";
      const fileName = `${country.toLowerCase()}${suffix}.json`;
      const res = await fetch(`/mockData/${fileName}`);
      if (!res.ok) throw new Error(`File not found: ${fileName}`);
      return await res.json();
    } catch (err) {
      console.error("Error loading mock data:", err);
      return [];
    }
  };

  const fetchCustomerFile = async (name) => {
    try {
      const file = `/mockData/customers/${name.toLowerCase()}.json`;
      const res = await fetch(file);
      if (!res.ok) throw new Error();
      return await res.json();
    } catch {
      return { error: `No data found for ${name}` };
    }
  };

  // --- Macro-based unified search ---
  const onBasicSearch = async () => {
    setShowAdvanced(false);
    setAdvancedData([]);
    setLoading(true);

    try {
      if (macro === "Country") {
        if (selectedCountries.length === 0) {
          alert("Please select at least one country!");
          return;
        }

        const results = await Promise.all(
          selectedCountries.map((c) => fetchCountryData(c, "basic"))
        );
        setData(results);
      } else if (macro === "Customer") {
        if (!customer1.trim() && !customer2.trim() && !partnerName.trim()) {
          return alert("Enter at least one name or partner");
        }

        const names = [customer1, customer2, partnerName]
          .filter(Boolean)
          .map((x) => x.toLowerCase());

        const results = await Promise.all(
          names.map((n) => fetchCustomerFile(n))
        );
        setData(results);
      } else if (macro === "Project") {
        if (!projectName.trim()) {
          alert("Please enter a project name!");
          return;
        }

        setData([
          {
            category: "Project Info",
            results: [
              {
                sub_category: "Project",
                metrics: {
                  name: { query: projectName, result: "Pending Data" },
                },
              },
            ],
          },
        ]);
      }
    } finally {
      setLoading(false);
    }
  };

  const onAdvanceSearch = async () => {
    setShowAdvanced(true);
    setLoading(true);

    try {
      if (macro === "Country") {
        if (selectedCountries.length === 0) {
          alert("Please select at least one country!");
          return;
        }

        const [basicRes, advRes] = await Promise.all([
          Promise.all(
            selectedCountries.map((c) => fetchCountryData(c, "basic"))
          ),
          Promise.all(
            selectedCountries.map((c) => fetchCountryData(c, "advanced"))
          ),
        ]);

        setData(basicRes);
        setAdvancedData(advRes);
      } else if (macro === "Customer") {
        if (!customer1.trim() && !customer2.trim()) {
          alert("Enter at least one customer name!");
          return;
        }

        const names = [customer1, customer2]
          .filter(Boolean)
          .map((x) => x.toLowerCase());

        try {
          const results = await Promise.all(
            names.map((n) => fetchCustomerFile(n))
          );

          setData(results);
          setAdvancedData(results); // ✅ until real advanced JSON exists
        } catch (err) {
          console.error("Customer advanced search error:", err);
          setAdvancedData([]);
        }
      } else if (macro === "Project") {
        if (!projectName.trim()) {
          alert("Please enter a project name!");
          return;
        }

        setData([
          {
            category: "Project Advanced Insights",
            results: [
              {
                sub_category: "Project",
                metrics: {
                  name: {
                    query: projectName,
                    result: "Deeper analysis coming soon",
                  },
                },
              },
            ],
          },
        ]);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        macro={macro}
        setMacro={(m) => {
          setMacro(m);
          setData([]);
          setAdvancedData([]);
          setPartnerName("");
        }}
        selectedCountries={selectedCountries}
        setSelectedCountries={setSelectedCountries}
        onBasicSearch={onBasicSearch}
        onAdvanceSearch={onAdvanceSearch}
        customer1={customer1}
        setCustomer1={setCustomer1}
        customer2={customer2}
        setCustomer2={setCustomer2}
        partnerName={partnerName}
        setPartnerName={setPartnerName}
        setData={setData}
        setAdvancedData={setAdvancedData}
        setShowAdvanced={setShowAdvanced}
      />

      <main className="flex-1 overflow-y-auto p-6 ml-72">
        <ResultsPanel
          macro={macro}
          selectedCountries={selectedCountries}
          data={data}
          loading={loading}
          showAdvanced={showAdvanced}
          advancedData={advancedData}
          customer1={customer1}
          setCustomer1={setCustomer1}
          customer2={customer2}
          setCustomer2={setCustomer2}
          partnerName={partnerName}
          setPartnerName={setPartnerName}
          setData={setData}
          setAdvancedData={setAdvancedData}
          setShowAdvanced={setShowAdvanced}
        />
      </main>
    </div>
  );
}
