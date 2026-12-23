'use client';

import { useId } from 'react';
import Select, { StylesConfig } from 'react-select';
import countries from 'world-countries';

export type CountryCodeOption = {
  value: string;
  label: string;
  countryName: string;
  dialCode: string;
};

const countryCodeOptions: CountryCodeOption[] = countries
  .filter((country) => country.idd.root)
  .flatMap((country) => {
    const shortSuffix = country.idd.suffixes.find((suffix) => suffix.length <= 2);
    const dialCode = `${country.idd.root}${shortSuffix ?? ''}`;
    return {
      value: `${country.name.common}-${dialCode}`,
      label: `${country.name.common} (${dialCode})`,
      countryName: country.name.common,
      dialCode,
    };
  })
  .sort((a, b) => a.countryName.localeCompare(b.countryName));

const selectStyles: StylesConfig<CountryCodeOption, false> = {
  control: (base, state) => ({
    ...base,
    minHeight: 44,
    height: 44,
    borderRadius: 6,
    borderColor: state.isFocused ? 'var(--accent)' : 'var(--border)',
    backgroundColor: 'var(--background)',
    boxShadow: 'none',
  }),
  valueContainer: (base) => ({ ...base, padding: '0 8px' }),
  input: (base) => ({ ...base, color: 'var(--foreground)', margin: 0 }),
  singleValue: (base) => ({ ...base, color: 'var(--foreground)' }),
  indicatorSeparator: () => ({ display: 'none' }),
  dropdownIndicator: (base) => ({ ...base, color: 'var(--foreground-muted)', padding: 8 }),
  menu: (base) => ({
    ...base,
    backgroundColor: 'var(--card)',
    border: '1px solid var(--border)',
    borderRadius: 6,
    zIndex: 120,
  }),
  menuPortal: (base) => ({ ...base, zIndex: 200 }),
  menuList: (base) => ({ ...base, maxHeight: 220 }),
  option: (base, state) => ({
    ...base,
    color: 'var(--foreground)',
    backgroundColor: state.isSelected
      ? 'color-mix(in srgb, var(--accent) 28%, var(--card))'
      : state.isFocused
        ? 'color-mix(in srgb, var(--accent) 14%, var(--card))'
        : 'var(--card)',
  }),
  noOptionsMessage: (base) => ({ ...base, color: 'var(--foreground-muted)' }),
};

type CountryCodeSelectProps = {
  countryName: string;
  dialCode: string;
  onChange: (countryName: string, dialCode: string) => void;
};

export function CountryCodeSelect({ countryName, dialCode, onChange }: CountryCodeSelectProps) {
  const id = useId();
  const value = countryCodeOptions.find(
    (option) => option.countryName === countryName && option.dialCode === dialCode,
  );

  return (
    <Select
      instanceId={id}
      inputId={`audit-country-code-${id}`}
      aria-label="Search country and country code"
      options={countryCodeOptions}
      value={value}
      onChange={(option) => {
        if (option) onChange(option.countryName, option.dialCode);
      }}
      placeholder="Code"
      isSearchable
      menuPosition="fixed"
      menuPortalTarget={typeof document === 'undefined' ? undefined : document.body}
      styles={selectStyles}
      className="w-[145px] shrink-0"
    />
  );
}
