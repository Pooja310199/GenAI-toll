"use client";
import React, { useState } from "react";
import { renderCategory } from "./renderers";
import { renderAdvanced } from "./renderAdvanced";
import { renderCustomer } from "./renderCustomer";
import { capitalizeWords } from "../Common/Utils";
// import DownloadPDFButton from "./DownloadPDFButton";

export default function ResultsPanel({
  macro,
  selectedCountries,
  data,
  loading,
  showAdvanced,
  advancedData,
  customer1,
  customer2,
  partnerName,
}) {
  const [expandedSections, setExpandedSections] = useState({});
  const [expandedMetrics, setExpandedMetrics] = useState({});
  const [expandedSources, setExpandedSources] = useState({});
  const [expandedSubIndicators, setExpandedSubIndicators] = useState({});
  const [expandedAdvSections, setExpandedAdvSections] = useState({});
  const [expandedQueries, setExpandedQueries] = useState({});
  const customers = [customer1, customer2, partnerName].filter(Boolean);

  const renderCountry = (countryData, countryName) => (
    <>
      {countryData.map((content, index) =>
        renderCategory({
          content,
          index,
          countryName,
          expandedSections,
          setExpandedSections,
          expandedMetrics,
          setExpandedMetrics,
          expandedSources,
          setExpandedSources,
          expandedSubIndicators,
          setExpandedSubIndicators,
        })
      )}
    </>
  );

  /* ✅ COUNTRY MODE */
  if (macro?.trim().toLowerCase() === "country") {
    return (
      <>
        {loading && <p>Loading data...</p>}
        {!loading && selectedCountries.length === 0 && (
          <p className="ml-2 mt-3 text-gray-700 text-sm">
            Select country to view results…
          </p>
        )}

        {/* ✅ BASIC SEARCH */}
        {selectedCountries.length > 0 && data?.length > 0 && (
          <div className="relative border border-gray-300 rounded-lg p-5 ml-2 mb-6 bg-white">
            <div className="absolute -top-3 left-4 bg-white px-2 text-base font-bold text-gray-700">
              Basic Search
            </div>

            <div className="grid grid-cols-2 gap-4 mb-3">
              {selectedCountries.map((c, idx) => (
                <h2
                  key={idx}
                  className="text-left text-sm font-semibold text-gray-700"
                >
                  Results for {capitalizeWords(c)}
                </h2>
              ))}
            </div>

            {selectedCountries.length === 1 && data[0] && (
              <div>{renderCountry(data[0], selectedCountries[0])}</div>
            )}

            {selectedCountries.length === 2 && data.length === 2 && (
              <div className="grid grid-cols-2 gap-4">
                <div>{renderCountry(data[0], selectedCountries[0])}</div>
                <div>{renderCountry(data[1], selectedCountries[1])}</div>
              </div>
            )}
          </div>
        )}

        {/* ✅ ADVANCED SEARCH */}
        {showAdvanced &&
          selectedCountries.length > 0 &&
          advancedData?.length > 0 && (
            <div className="relative border border-gray-300 rounded-lg p-5 ml-2 bg-white">
              <div className="absolute -top-3 left-4 bg-white px-2 text-base font-bold text-gray-700">
                Advanced Search
              </div>

              {/* <div className="grid grid-cols-2 gap-4 mb-3">
                {selectedCountries.map((c, idx) => (
                  <h2
                    key={idx}
                    className="text-left text-sm font-semibold text-gray-700"
                  >
                    Results for {capitalizeWords(c)}
                  </h2>
                ))}
              </div> */}

              {selectedCountries.length === 1 &&
                renderAdvanced({
                  data: advancedData[0],
                  countryName: selectedCountries[0],
                  expandedAdvSections,
                  setExpandedAdvSections,
                  expandedQueries,
                  setExpandedQueries,
                })}

              {selectedCountries.length === 2 && advancedData.length === 2 && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    {renderAdvanced({
                      data: advancedData[0],
                      countryName: selectedCountries[0],
                      expandedAdvSections,
                      setExpandedAdvSections,
                      expandedQueries,
                      setExpandedQueries,
                    })}
                  </div>
                  <div>
                    {renderAdvanced({
                      data: advancedData[1],
                      countryName: selectedCountries[1],
                      expandedAdvSections,
                      setExpandedAdvSections,
                      expandedQueries,
                      setExpandedQueries,
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
      </>
    );
  }

  /* ✅ CUSTOMER MODE */
  if (macro.toLowerCase().includes("customer")) {
    return (
      <>
        {loading && <p>Loading...</p>}

        {!loading && customers.length === 0 && (
          <p className="ml-2 mt-3 text-gray-700 text-sm">
            Select customer to view results…
          </p>
        )}

        {/* ✅ BASIC SEARCH */}
        {customers.length > 0 && data?.length > 0 && (
          <div className="relative border border-gray-300 rounded-lg p-5 ml-2 mb-6 bg-white">
            <div className="absolute -top-3 left-4 bg-white px-2 text-base font-bold text-gray-700">
              Basic Search
            </div>

            <div
              className={`flex gap-5 ${
                data.length === 2 ? "flex-row" : "flex-col"
              }`}
            >
              {customers.map((cust, idx) => {
                const custData = data[idx];
                if (!custData) return null;

                const safeArray = Array.isArray(custData)
                  ? custData
                  : [custData];

                return (
                  <div
                    key={cust}
                    className={data.length === 2 ? "w-1/2" : "w-full"}
                  >
                    <div className="text-left text-sm font-semibold text-gray-700 mb-2">
                      Results for {capitalizeWords(cust)}
                      {partnerName &&
                        cust.toLowerCase() === partnerName.toLowerCase() && (
                          <span className="text-xs text-gray-500">
                            {" "}
                            (Consortium Partner)
                          </span>
                        )}
                    </div>

                    {safeArray.map((content, index) => (
                      <div key={`${cust}-cat-${index}`}>
                        {renderCustomer({
                          content,
                          index,
                          expandedSections,
                          setExpandedSections,
                          expandedMetrics,
                          setExpandedMetrics,
                          expandedSources,
                          setExpandedSources,
                          expandedSubIndicators,
                          setExpandedSubIndicators,
                        })}
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ✅ ADVANCED SEARCH */}
        {showAdvanced && customers.length > 0 && advancedData?.length > 0 && (
          <div className="relative border border-gray-300 rounded-lg p-5 ml-2 bg-white">
            <div className="absolute -top-3 left-4 bg-white px-2 text-base font-bold text-gray-700">
              Advanced Search
            </div>

            <p className="text-sm font-semibold text-gray-700 mb-2">
              (Customer advanced results section placeholder)
            </p>
          </div>
        )}
      </>
    );
  }

  return null;
}
