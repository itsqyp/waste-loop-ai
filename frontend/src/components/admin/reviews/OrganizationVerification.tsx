import { useMemo, useState } from "react";
import adminData from "../../../data/adminDashboard.json";

import type { PendingOrganization, ReviewStatus } from "./reviewTypes";

import ReviewStatusBadge from "./ReviewStatusBadge";

type OrganizationFilter = "All" | ReviewStatus;

const initialOrganizations =
  adminData.pendingOrganizations as PendingOrganization[];

function OrganizationVerification() {
  const [organizations, setOrganizations] =
    useState<PendingOrganization[]>(initialOrganizations);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<OrganizationFilter>("All");

  const [selectedOrganizationId, setSelectedOrganizationId] = useState<
    string | null
  >(null);

  const [feedback, setFeedback] = useState("");

  const filteredOrganizations = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    return organizations.filter((organization) => {
      const matchesSearch = [
        organization.id,
        organization.name,
        organization.organizationType,
        organization.registrationNumber,
        organization.contactPerson,
        organization.address,
      ].some((value) => value.toLowerCase().includes(search));

      const matchesStatus =
        statusFilter === "All" || organization.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [organizations, searchTerm, statusFilter]);

  const selectedOrganization =
    organizations.find(
      (organization) => organization.id === selectedOrganizationId,
    ) ?? null;

  const pendingCount = organizations.filter(
    (organization) => organization.status === "Pending",
  ).length;

  const approvedCount = organizations.filter(
    (organization) => organization.status === "Approved",
  ).length;

  const rejectedCount = organizations.filter(
    (organization) => organization.status === "Rejected",
  ).length;

  const updateOrganizationStatus = (id: string, status: ReviewStatus) => {
    setOrganizations((current) =>
      current.map((organization) =>
        organization.id === id ? { ...organization, status } : organization,
      ),
    );

    setFeedback(
      status === "Approved"
        ? `${id} has been verified successfully.`
        : `${id} verification has been rejected.`,
    );

    setSelectedOrganizationId(null);
  };

  const formatDate = (dateString: string) => {
    return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-BD", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-6">
      <section>
        <p className="text-xs font-semibold uppercase tracking-wider text-dusty-olive">
          Organization management
        </p>

        <h2 className="mt-1 text-2xl font-bold text-jet-black">
          Organization Verification
        </h2>

        <p className="mt-2 text-sm text-jet-black/50">
          Verify platform participants and review their registration
          information.
        </p>
      </section>

      {feedback && (
        <div className="flex items-center justify-between rounded-xl border border-dusty-olive/20 bg-dusty-olive/10 px-4 py-3">
          <p className="text-sm font-semibold text-dusty-olive">
            <i className="ri-checkbox-circle-line mr-2" />
            {feedback}
          </p>

          <button
            type="button"
            onClick={() => setFeedback("")}
            aria-label="Dismiss message"
          >
            <i className="ri-close-line text-lg" />
          </button>
        </div>
      )}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          {
            label: "Awaiting Verification",
            value: pendingCount,
            icon: "ri-time-line",
            color: "text-amber-700",
            background: "bg-amber-50",
          },
          {
            label: "Verified Organizations",
            value: approvedCount,
            icon: "ri-building-line",
            color: "text-green-700",
            background: "bg-green-50",
          },
          {
            label: "Rejected Applications",
            value: rejectedCount,
            icon: "ri-close-circle-line",
            color: "text-red-700",
            background: "bg-red-50",
          },
        ].map((item) => (
          <article
            key={item.label}
            className="rounded-2xl border border-jet-black/5 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-jet-black/50">{item.label}</p>

              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.background} ${item.color}`}
              >
                <i className={`${item.icon} text-xl`} />
              </div>
            </div>

            <h3 className="mt-3 text-2xl font-bold text-jet-black">
              {item.value}
            </h3>
          </article>
        ))}
      </section>

      <section className="rounded-2xl border border-jet-black/5 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="font-bold text-jet-black">
              Organization Applications
            </h3>
            <p className="mt-1 text-xs text-jet-black/45">
              {filteredOrganizations.length} organization(s) found
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-jet-black/35" />

              <input
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search organizations..."
                className="w-full rounded-xl border border-jet-black/10 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-dusty-olive sm:w-64"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value as OrganizationFilter)
              }
              className="rounded-xl border border-jet-black/10 bg-white px-4 py-2.5 text-sm outline-none focus:border-dusty-olive"
            >
              <option value="All">All statuses</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead>
              <tr className="border-b border-jet-black/5 text-[11px] uppercase tracking-wider text-jet-black/40">
                <th className="px-4 py-3 font-bold">Organization</th>
                <th className="px-4 py-3 font-bold">Type</th>
                <th className="px-4 py-3 font-bold">Registration ID</th>
                <th className="px-4 py-3 font-bold">Contact Person</th>
                <th className="px-4 py-3 font-bold">Submitted</th>
                <th className="px-4 py-3 font-bold">Status</th>
                <th className="px-4 py-3 text-right font-bold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-jet-black/5">
              {filteredOrganizations.map((organization) => (
                <tr
                  key={organization.id}
                  className="transition hover:bg-porcelain/50"
                >
                  <td className="px-4 py-4">
                    <p className="text-sm font-bold text-jet-black">
                      {organization.name}
                    </p>
                    <p className="mt-1 text-xs text-jet-black/40">
                      {organization.id}
                    </p>
                  </td>

                  <td className="px-4 py-4">
                    <span className="rounded-lg bg-porcelain px-2.5 py-1.5 text-xs font-semibold text-jet-black/65">
                      {organization.organizationType}
                    </span>
                  </td>

                  <td className="px-4 py-4 text-xs text-jet-black/60">
                    {organization.registrationNumber}
                  </td>

                  <td className="px-4 py-4 text-sm text-jet-black/65">
                    {organization.contactPerson}
                  </td>

                  <td className="px-4 py-4 text-xs text-jet-black/50">
                    {formatDate(organization.submittedDate)}
                  </td>

                  <td className="px-4 py-4">
                    <ReviewStatusBadge status={organization.status} />
                  </td>

                  <td className="px-4 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedOrganizationId(organization.id)}
                      className="rounded-lg bg-porcelain px-3 py-2 text-xs font-bold text-jet-black transition hover:bg-dusty-olive/10 hover:text-dusty-olive"
                    >
                      Review <i className="ri-arrow-right-line ml-1" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredOrganizations.length === 0 && (
            <div className="py-12 text-center">
              <i className="ri-building-line text-3xl text-jet-black/20" />
              <p className="mt-2 text-sm font-semibold text-jet-black/60">
                No organizations found
              </p>
              <p className="mt-1 text-xs text-jet-black/40">
                Try changing your search or status filter.
              </p>
            </div>
          )}
        </div>
      </section>

      {selectedOrganization && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-jet-black/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedOrganizationId(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="organization-review-title"
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-jet-black/5 px-6 py-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-dusty-olive">
                  Organization inspection
                </p>
                <h3
                  id="organization-review-title"
                  className="mt-1 text-lg font-bold text-jet-black"
                >
                  {selectedOrganization.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedOrganizationId(null)}
                aria-label="Close modal"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-porcelain text-jet-black/60"
              >
                <i className="ri-close-line text-xl" />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-jet-black/45">
                  {selectedOrganization.id}
                </p>
                <ReviewStatusBadge status={selectedOrganization.status} />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  ["Organization type", selectedOrganization.organizationType],
                  [
                    "Registration number",
                    selectedOrganization.registrationNumber,
                  ],
                  ["Contact person", selectedOrganization.contactPerson],
                  ["Email", selectedOrganization.email],
                  ["Phone", selectedOrganization.phone],
                  ["Address", selectedOrganization.address],
                  ["Submitted date", selectedOrganization.submittedDate],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl bg-porcelain p-3">
                    <p className="text-[11px] text-jet-black/45">{label}</p>
                    <p className="mt-1 break-words text-sm font-semibold text-jet-black">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="text-sm font-bold text-jet-black">
                  Organization description
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-jet-black/60">
                  {selectedOrganization.description}
                </p>
              </div>

              <div>
                <h4 className="mb-3 text-sm font-bold text-jet-black">
                  Submitted documents
                </h4>

                <div className="space-y-2">
                  {selectedOrganization.documents.map((document) => (
                    <div
                      key={document}
                      className="flex items-center gap-3 rounded-xl border border-jet-black/5 p-3"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-dusty-olive/10 text-dusty-olive">
                        <i className="ri-file-text-line text-lg" />
                      </div>

                      <span className="flex-1 text-sm font-medium text-jet-black/70">
                        {document}
                      </span>

                      <span className="text-[10px] font-semibold text-amber-700">
                        Metadata only
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-2 text-xs leading-relaxed text-jet-black/40">
                  These sample records represent document names only. Actual
                  document viewing and authenticity checks will require uploaded
                  files and backend support.
                </p>
              </div>

              {selectedOrganization.status === "Pending" && (
                <div className="flex flex-col-reverse gap-3 border-t border-jet-black/5 pt-5 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      updateOrganizationStatus(
                        selectedOrganization.id,
                        "Rejected",
                      )
                    }
                    className="rounded-xl border border-red-200 px-5 py-3 text-sm font-bold text-red-600 hover:bg-red-50"
                  >
                    <i className="ri-close-circle-line mr-2" />
                    Reject
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      updateOrganizationStatus(
                        selectedOrganization.id,
                        "Approved",
                      )
                    }
                    className="rounded-xl bg-dusty-olive px-5 py-3 text-sm font-bold text-white hover:bg-dusty-olive/90"
                  >
                    <i className="ri-check-line mr-2" />
                    Verify Organization
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default OrganizationVerification;
