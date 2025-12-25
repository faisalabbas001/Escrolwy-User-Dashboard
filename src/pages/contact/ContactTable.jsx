import Chip from "../../components/Chip";
import { useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";

// Dummy data Table
const dataDummyTable = [
  {
    id: "50965910",
    subject: "Question About Escrow Payment Process",
    createdAt: "Aug 17,2024",
    status: [
      {
        variantStatus: "warning",
        label: "In Progress",
      },
    ],
    lastActivity: "Aug 17,2024",
    to: "/detail-trx/buyer",
  },
  {
    id: "50965910",
    subject: "Question About Escrow Payment Process",
    createdAt: "Aug 17,2024",
    status: [
      {
        variantStatus: "success",
        label: "Solved",
      },
    ],
    lastActivity: "Aug 17,2024",
    to: "/detail-trx/seller",
  },
  {
    id: "50965910",
    subject: "Question About Escrow Payment Process",
    createdAt: "Aug 17,2024",
    status: [
      {
        variantStatus: "rest",
        label: "Closed",
      },
    ],
    lastActivity: "Aug 17,2024",
    to: "/detail-trx/broker",
  },
  {
    id: "50965910",
    subject: "Question About Escrow Payment Process",
    createdAt: "Aug 17,2024",
    status: [
      {
        variantStatus: "warning",
        label: "Awaiting Aggrement",
      },
      {
        variantStatus: "success",
        label: "Awaiting Payment",
      },
    ],
    lastActivity: "Aug 17,2024",
  },
  {
    id: "50965910",
    subject: "Question About Escrow Payment Process",
    createdAt: "Aug 17,2024",
    status: [
      {
        variantStatus: "error",
        label: "Requires Your Action",
      },
      {
        variantStatus: "rest",
        label: "Requires Seller Action",
      },
    ],
    lastActivity: "Aug 17,2024",
  },
  {
    id: "50965910",
    subject: "Question About Escrow Payment Process",
    createdAt: "Aug 17,2024",
    status: [
      {
        variantStatus: "rest",
        label: "Cancelled",
      },
    ],
    lastActivity: "Aug 17,2024",
  },
  {
    id: "50965910",
    subject: "Question About Escrow Payment Process",
    createdAt: "Aug 17,2024",
    status: [
      {
        variantStatus: "warning",
        label: "In Progress",
      },
    ],
    lastActivity: "Aug 17,2024",
  },
  {
    id: "50965910",
    subject: "Question About Escrow Payment Process",
    createdAt: "Aug 17,2024",
    status: [
      {
        variantStatus: "warning",
        label: "In Progress",
      },
    ],
    lastActivity: "Aug 17,2024",
  },
];

const ContactTable = () => {
  const navigate = useNavigate();

  return (
    <div className="p-4 h-full w-full">
      <h1 className="text-primary font-bold text-xl lg:text-3xl mb-4">
        Contact Us
      </h1>
      <div className="bg-surface-0 border border-minimal rounded-xl p-4 overflow-x-hidden overflow-y-auto max-h-[calc(100dvh_-_136px)] lg:max-h-[calc(100dvh_-_100px)]">
        <div className="flex justify-between items-center mb-4 flex-wrap lg:flex-nowrap gap-4">
          <div className="relative w-full lg:w-64">
            <div className="absolute inset-y-0 left-0 flex items-center pl-5">
              <Icon
                icon="iconamoon:search-thin"
                className="w-4 h-4 text-tertiary"
              />
            </div>
            <input
              type="text"
              className="pl-11 border border-minimal rounded-full py-2.5 px-5 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-300 w-full text-dark-blue-60 text-sm"
              placeholder="Search"
            />
          </div>
          <span className="text-secondary text-sm w-fit lg:text-right">
            You are viewing <b>10</b> of <b>64</b> enquiries
          </span>
        </div>
        <div className="w-full overflow-x-auto">
          <table className="border border-minimal rounded-xl border-separate xl:table-fixed w-full border-spacing-0 table-custom">
            <thead className="bg-primary-0/10">
              <tr>
                <th className="py-3 px-6 first:pl-4 last:pr-4 relative">
                  <div className="flex gap-1 items-center">
                    <span className="text-secondary font-bold">ID</span>
                    <Icon icon="uil:arrow-down" className="text-secondary" />
                  </div>
                </th>
                <th className="py-3 px-6 first:pl-4 last:pr-4 relative">
                  <div className="flex gap-1 items-center">
                    <span className="text-secondary font-bold">Subject</span>
                    <Icon icon="uil:arrow-down" className="text-secondary" />
                  </div>
                </th>
                <th className="py-3 px-6 first:pl-4 last:pr-4 relative">
                  <div className="flex gap-1 items-center">
                    <span className="text-secondary font-bold">Created</span>
                    <Icon icon="uil:arrow-down" className="text-secondary" />
                  </div>
                </th>
                <th className="py-3 px-6 first:pl-4 last:pr-4 relative">
                  <div className="flex gap-1 items-center">
                    <span className="text-secondary font-bold">Status</span>
                    <Icon icon="uil:arrow-down" className="text-secondary" />
                  </div>
                </th>
                <th className="py-3 px-6 first:pl-4 last:pr-4 relative">
                  <div className="flex gap-1 items-center">
                    <span className="text-secondary font-bold">
                      Last Activity
                    </span>
                    <Icon icon="uil:arrow-down" className="text-secondary" />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {dataDummyTable.map((item, index) => (
                <tr
                  key={index}
                  onClick={() => navigate(item.to)}
                  className="cursor-pointer hover:bg-primary-500/3 transition-all duration-300"
                >
                  <td className="h-20 px-6 first:pl-4 last:pr-4 relative">
                    <p className="text-primary text-sm">{item.id}</p>
                  </td>
                  <td className="h-20 px-6 first:pl-4 last:pr-4 relative">
                    <p className="text-primary text-sm text-ellipsis-2">
                      {item.subject}
                    </p>
                  </td>
                  <td className="h-20 px-6 first:pl-4 last:pr-4 relative">
                    <p className="text-primary text-sm">{item.createdAt}</p>
                  </td>
                  <td className="px-6 first:pl-4 last:pr-4 relative h-20">
                    <div className="flex flex-col gap-2">
                      {item.status.map((data, index) => (
                        <Chip
                          key={index}
                          variant={data.variantStatus}
                          title={data.label}
                        />
                      ))}
                    </div>
                  </td>
                  <td className="h-20 px-6 first:pl-4 last:pr-4 relative">
                    <p className="text-primary text-sm">{item.lastActivity}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ContactTable;
