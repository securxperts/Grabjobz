import React from 'react';
import { FiCheck, FiX } from 'react-icons/fi';
import { features } from './PricingData';

export default function FeatureComparison() {
  return (
    <section className="py-24 px-6 bg-[#F9FBFF]">
      <div className="max-w-6xl mx-auto overflow-x-auto">
        <h2 className="text-3xl font-bold text-[#042C53] mb-12 text-center">COMPARE FEATURES BY PLAN</h2>
        <table className="w-full min-w-[980px] text-left border-collapse">
          <thead>
            <tr className="bg-white border-b border-gray-200">
              <th className="py-6 font-semibold text-[#1E293B] text-center  text-xs tracking-wider">Features</th>
              <th className="py-6 font-semibold text-[#1E293B] text-center  text-xs tracking-wider">Starter</th>
              <th className="py-6 font-semibold text-[#1E293B] text-center  text-xs tracking-wider">Growth</th>
              <th className="py-6 font-semibold text-[#1E293B] text-center text-xs tracking-wider">Professional</th>
              <th className="py-6 font-semibold text-[#1E293B] text-center  text-xs tracking-wider">Enterprise</th>
            </tr>
          </thead>
          <tbody>
            {features.map((cat, i) => (
              <React.Fragment key={i}>
                {cat.category && (
                  <tr className="bg-gray-50/50">
                    <td colSpan="5" className="py-4 px-4 font-bold text-[#1877F2] text-xs  tracking-wider">{cat.category}</td>
                  </tr>
                )}
                {cat.items.map((item, idx) => (
                  <tr key={idx} className="border-b border-gray-100 hover:bg-white transition-colors">
                    <td className="py-6 px-4 text-gray-700 font-medium">{item.name}</td>
                    <td className="py-6 text-center text-gray-500">{typeof item.starter === 'string' ? item.starter : item.starter ? <FiCheck className="mx-auto text-green-500" /> : <FiX className="mx-auto text-red-300" />}</td>
                    <td className="py-6 text-center text-gray-500">{typeof item.growth === 'string' ? item.growth : item.growth ? <FiCheck className="mx-auto text-green-500" /> : <FiX className="mx-auto text-red-300" />}</td>
                    <td className="py-6 text-center text-gray-500">{typeof item.prof === 'string' ? item.prof : item.prof ? <FiCheck className="mx-auto text-green-500" /> : <FiX className="mx-auto text-red-300" />}</td>
                    <td className="py-6 text-center text-gray-500">{typeof item.ent === 'string' ? item.ent : item.ent ? <FiCheck className="mx-auto text-green-500" /> : <FiX className="mx-auto text-red-300" />}</td>
                  </tr>
                ))}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
