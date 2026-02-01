"use client";

import * as Dropdown from "@/components/ui/dropdown";
import { RiArrowDownSLine, RiArrowRightUpLongLine } from "@remixicon/react";
import { useState } from "react";
import Link from "next/link";

interface DropdownItem {
  label: string;
  showArrow?: boolean;
  onClick?: () => void;
  href?: string;
}

interface HeaderDropdownProps {
  trigger: string;
  items: DropdownItem[];
  label?: string;
  className?: string;
}

export default function HeaderDropdown({
  trigger,
  items,
  label,
  className = "",
}: HeaderDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dropdown.Root onOpenChange={setIsOpen}>
      <Dropdown.Trigger asChild>
        <button
          className={`text-slate-700 hover:text-slate-900 font-medium flex items-center gap-1 cursor-pointer transition-colors px-2 py-1.5 rounded-10 ${
            isOpen ? "bg-bg-weak-50" : "hover:bg-bg-weak-50"
          }`}
        >
          {trigger}
          <span className="text-xs text-text-soft-400">
            <RiArrowDownSLine
              className={`transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </span>
        </button>
      </Dropdown.Trigger>
      <Dropdown.Content
        className={`min-w-[196px] w-auto px-6 py-8 ${className}`}
        sideOffset={23}
      >
        {label && <Dropdown.Label>{label}</Dropdown.Label>}
        {items.map((item, index) => (
          item.href ? (
            <Link key={index} href={item.href}>
              <Dropdown.Item
                className="py-2.5 group/dropdown-item"
              >
                <span className="flex items-center gap-2 w-full">
                  <span>{item.label}</span>
                  <RiArrowRightUpLongLine className="w-4 h-4 opacity-0 group-hover/dropdown-item:opacity-100 transition-opacity duration-200 text-primary-base" />
                </span>
              </Dropdown.Item>
            </Link>
          ) : (
            <Dropdown.Item
              key={index}
              className="py-2.5 group/dropdown-item"
              onClick={item.onClick}
            >
              <span className="flex items-center gap-2 w-full">
                <span>{item.label}</span>
                <RiArrowRightUpLongLine className="w-4 h-4 opacity-0 group-hover/dropdown-item:opacity-100 transition-opacity duration-200 text-primary-base" />
              </span>
            </Dropdown.Item>
          )
        ))}
      </Dropdown.Content>
    </Dropdown.Root>
  );
}
