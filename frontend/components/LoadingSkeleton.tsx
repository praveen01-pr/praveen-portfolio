import React from "react";

export function CardSkeleton() {
  return (
    <div className="rounded-2xl bg-[#121417] border border-[#20232a] p-6 animate-pulse space-y-4">
      <div className="h-4 bg-[#232630] rounded w-1/3"></div>
      <div className="h-6 bg-[#232630] rounded w-2/3"></div>
      <div className="space-y-2">
        <div className="h-3 bg-[#232630] rounded w-full"></div>
        <div className="h-3 bg-[#232630] rounded w-4/5"></div>
      </div>
      <div className="flex gap-2 pt-2">
        <div className="h-6 w-16 bg-[#232630] rounded-full"></div>
        <div className="h-6 w-16 bg-[#232630] rounded-full"></div>
      </div>
    </div>
  );
}

export function ProjectSkeleton() {
  return (
    <div className="rounded-2xl bg-[#121417] border border-[#20232a] overflow-hidden animate-pulse">
      <div className="h-48 bg-[#1f222b] w-full"></div>
      <div className="p-6 space-y-3">
        <div className="h-5 bg-[#232630] rounded w-3/4"></div>
        <div className="h-3 bg-[#232630] rounded w-full"></div>
        <div className="h-3 bg-[#232630] rounded w-5/6"></div>
        <div className="flex gap-2 pt-2">
          <div className="h-6 w-14 bg-[#232630] rounded-full"></div>
          <div className="h-6 w-14 bg-[#232630] rounded-full"></div>
          <div className="h-6 w-14 bg-[#232630] rounded-full"></div>
        </div>
      </div>
    </div>
  );
}
