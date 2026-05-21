import React, { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

const COUNTRY_CODES = [
  { code: '+91', label: 'IN (+91)', maxLength: 10 },
  { code: '+1', label: 'US/CA (+1)', maxLength: 10 },
  { code: '+44', label: 'UK (+44)', maxLength: 10 },
  { code: '+61', label: 'AU (+61)', maxLength: 9 },
  { code: '+971', label: 'AE (+971)', maxLength: 9 },
  { code: '+65', label: 'SG (+65)', maxLength: 8 },
  { code: '+49', label: 'DE (+49)', maxLength: 11 },
  { code: '+33', label: 'FR (+33)', maxLength: 9 },
  { code: '+81', label: 'JP (+81)', maxLength: 10 },
  { code: '+86', label: 'CN (+86)', maxLength: 11 },
  { code: '+55', label: 'BR (+55)', maxLength: 11 },
  { code: '+27', label: 'ZA (+27)', maxLength: 9 },
  { code: '+34', label: 'ES (+34)', maxLength: 9 },
  { code: '+39', label: 'IT (+39)', maxLength: 10 },
  { code: '+31', label: 'NL (+31)', maxLength: 9 },
  { code: '+41', label: 'CH (+41)', maxLength: 9 },
  { code: '+46', label: 'SE (+46)', maxLength: 9 },
  { code: '+82', label: 'KR (+82)', maxLength: 10 },
  { code: '+90', label: 'TR (+90)', maxLength: 10 },
  { code: '+52', label: 'MX (+52)', maxLength: 10 },
  { code: '+64', label: 'NZ (+64)', maxLength: 9 },
  { code: '+62', label: 'ID (+62)', maxLength: 11 },
  { code: '+60', label: 'MY (+60)', maxLength: 10 },
  { code: '+63', label: 'PH (+63)', maxLength: 10 },
  { code: '+66', label: 'TH (+66)', maxLength: 9 },
  { code: '+84', label: 'VN (+84)', maxLength: 10 },
  { code: '+20', label: 'EG (+20)', maxLength: 10 },
  { code: '+234', label: 'NG (+234)', maxLength: 10 },
  { code: '+254', label: 'KE (+254)', maxLength: 9 },
];

const PhoneInput = ({ name, value = '+91', onPhoneChange, required, placeholder }) => {
  const [dialCode, setDialCode] = useState('+91');
  const [phoneNumber, setPhoneNumber] = useState('');

  const selectedCountry = COUNTRY_CODES.find(c => c.code === dialCode) || COUNTRY_CODES[0];
  const maxLen = selectedCountry.maxLength;

  // Sync state with parent value if it resets
  useEffect(() => {
    if (value === '+91' || value === '') {
      setDialCode('+91');
      setPhoneNumber('');
    }
  }, [value]);

  const handleDialCodeChange = (e) => {
    const newDialCode = e.target.value;
    const newCountry = COUNTRY_CODES.find(c => c.code === newDialCode) || COUNTRY_CODES[0];
    const newMaxLen = newCountry.maxLength;
    
    let currentNumber = phoneNumber;
    if (currentNumber.length > newMaxLen) {
      currentNumber = currentNumber.slice(0, newMaxLen);
      setPhoneNumber(currentNumber);
    }
    
    setDialCode(newDialCode);
    if (onPhoneChange) {
      onPhoneChange({
        target: { name, value: `${newDialCode}${currentNumber}` }
      });
    }
  };

  const handleNumberChange = (e) => {
    let newNumber = e.target.value.replace(/\D/g, ''); // Digits only
    if (newNumber.length > maxLen) {
      newNumber = newNumber.slice(0, maxLen);
    }
    setPhoneNumber(newNumber);
    if (onPhoneChange) {
      onPhoneChange({
        target: { name, value: `${dialCode}${newNumber}` }
      });
    }
  };

  return (
    <div className="flex gap-2 w-full relative">
      {/* Country Code Select */}
      <div className="relative w-[110px] shrink-0">
        <select
          value={dialCode}
          onChange={handleDialCodeChange}
          className="w-full px-3 py-2 rounded-xl bg-white/80 border border-[#0D47FF]/20 focus:border-[#0D47FF] focus:ring-2 focus:ring-[#0D47FF]/20 transition-all outline-none appearance-none text-[#021B5B] font-medium"
        >
          {COUNTRY_CODES.map((country) => (
            <option key={country.code} value={country.code}>
              {country.label}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#0D47FF] pointer-events-none" />
      </div>

      {/* Phone Number Input */}
      <input
        required={required}
        type="tel"
        value={phoneNumber}
        onChange={handleNumberChange}
        maxLength={maxLen}
        placeholder={placeholder || "123-456-7890"}
        className="w-full px-3 py-2 rounded-xl bg-white/80 border border-[#0D47FF]/20 focus:border-[#0D47FF] focus:ring-2 focus:ring-[#0D47FF]/20 transition-all outline-none text-[#021B5B] font-medium placeholder:text-[#021B5B]/40"
      />
    </div>
  );
};

export default PhoneInput;
