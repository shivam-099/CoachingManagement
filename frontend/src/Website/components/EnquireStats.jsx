const EnquireStats = () => {
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">
            Enquiry Records
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950">
            Student Enquiries
          </h1>
          <p className="text-sm text-neutral-600 max-w-xl">
            Review, filter, follow up, and store details for every student
            entered through the callback and admission enquiry forms.
          </p>
        </div>
      </div>

      <section className="lg:flex lg:items-center border-neutral-200 py-4 lg:py-5 grid grid-cols-2 lg:justify-between lg:border-b lg:px-20">
        <div className="space-y-1 ">
          <div className="font-display text-3xl font-bold tracking-tight text-neutral-950">
            120
          </div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">
            Total Enquiries
          </div>
        </div>
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-orange-600">
            18
          </div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">
            New / Pending
          </div>
        </div>
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-neutral-950">
            34
          </div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">
            Contacted
          </div>
        </div>
        <div className="space-y-1">
          <div className="font-display text-3xl font-bold tracking-tight text-neutral-950">
            56
          </div>
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">
            Enrolled
          </div>
        </div>
      </section>
    </div>
  );
};

export default EnquireStats;
