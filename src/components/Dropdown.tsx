// import React, { useState, useEffect, useRef } from "react";
// import { Icon } from "@iconify/react";
// import iconChecked from "../assets/icons/iconChecked.svg";

// interface User {
//   id: number;
//   label: string;
//   img?: string;
// }

// interface DropdownProps {
//   users: User[];
//   defaultUser?: User;
//   placeholder?: string;
//   onSelect?: (user: User) => void;
//   className;
//   icon?: string;
// }

// const Dropdown: React.FC<DropdownProps> = ({
//   users,
//   defaultUser,
//   placeholder = "Select an option",
//   onSelect,
//   className,
//   icon = "tabler:chevron-down",
// }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [selectedUser, setSelectedUser] = useState<User | null>(
//     defaultUser || null
//   );

//   const dropdownRef = useRef<HTMLDivElement>(null);

//   const toggleDropdown = () => setIsOpen((prev) => !prev);

//   const selectUser = (user: User) => {
//     setSelectedUser(user);
//     onSelect?.(user);
//     setIsOpen(false);
//   };

//   const handleClickOutside = (event: MouseEvent) => {
//     if (
//       dropdownRef.current &&
//       !dropdownRef.current.contains(event.target as Node)
//     ) {
//       setIsOpen(false);
//     }
//   };

//   useEffect(() => {
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, []);

//   return (
//     <div ref={dropdownRef} className="relative">
//       <button
//         type="button"
//         className={`flex gap-2 items-center w-full cursor-pointer grid-cols-1 rounded-xl bg-surface-0 py-3 px-4 text-left text-primary border border-minimal focus:ring-2 focus:ring-primary-500 transition-all duration-300 ${className}`}
//         onClick={toggleDropdown}
//         aria-haspopup="listbox"
//         aria-expanded={isOpen}
//       >
//         <span className="col-start-1 row-start-1 flex items-center gap-3 pr-6 w-full">
//           {selectedUser ? (
//             <>
//               {selectedUser.img && (
//                 <img
//                   src={selectedUser.img}
//                   alt={selectedUser.label}
//                   className="w-6 h-6 rounded-full"
//                 />
//               )}
//               <span className="block text-sm">{selectedUser.label}</span>
//             </>
//           ) : (
//             <span className="text-secondary text-sm">{placeholder}</span>
//           )}
//         </span>
//         <Icon
//           icon={icon}
//           className={`col-start-1 row-start-1 w-6 h-6 justify-self-end text-secondary transform transition-transform duration-300 min-w-6 min-h-6 ${
//             isOpen ? "rotate-180" : ""
//           }`}
//         />
//       </button>

//       {isOpen && (
//         <ul
//           className="absolute z-10 mt-1 min-w-full w-max p-3 rounded-xl border border-minimal bg-surface-0 flex flex-col gap-2 max-h-72 overflow-y-auto"
//           role="listbox"
//         >
//           {users.map((user) => (
//             <li
//               key={user.id}
//               className={`relative rounded-xl cursor-pointer py-3 px-4 flex items-center gap-3 text-primary select-none hover:bg-surface-1 ${
//                 selectedUser && selectedUser.id === user.id
//                   ? "bg-surface-1"
//                   : "bg-surface-0"
//               }`}
//               onClick={() => selectUser(user)}
//               role="option"
//             >
//               {user.img && (
//                 <img
//                   src={user.img}
//                   alt={user.label}
//                   className="w-5 h-5 rounded-full"
//                 />
//               )}
//               <div className="flex items-center justify-between gap-2 w-full">
//                 <span className="text-ellipsis-1 text-sm">{user.label}</span>
//                 {selectedUser && selectedUser.id === user.id && (
//                   <img src={iconChecked} alt="Escrowly" />
//                 )}
//               </div>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// };

// export default Dropdown;

import React, { useState, useEffect, useRef } from "react";
import { Icon } from "@iconify/react";
import iconChecked from "../assets/icons/iconChecked.svg";

interface User {
  id: number;
  label: string;
  img?: string;
}

interface DropdownProps {
  users: User[];
  defaultUser?: User;
  placeholder?: string;
  onSelect?: (user: User) => void;
  className?: string;
  icon?: string;
}

const Dropdown: React.FC<DropdownProps> = ({
  users,
  defaultUser,
  placeholder = "Select an option",
  onSelect,
  className = "",
  icon = "tabler:chevron-down",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(
    defaultUser || null
  );
  const [dropUp, setDropUp] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const toggleDropdown = () => setIsOpen((prev) => !prev);

  const selectUser = (user: User) => {
    setSelectedUser(user);
    onSelect?.(user);
    setIsOpen(false);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (isOpen && dropdownRef.current && listRef.current) {
      const rect = dropdownRef.current.getBoundingClientRect();
      const listHeight = listRef.current.offsetHeight;
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;

      if (spaceBelow < listHeight && spaceAbove > listHeight) {
        setDropUp(true);
      } else {
        setDropUp(false);
      }
    }
  }, [isOpen]);

  return (
    <div ref={dropdownRef} className="relative">
      <button
        type="button"
        className={`flex gap-2 items-center w-full cursor-pointer grid-cols-1 rounded-xl bg-surface-0 py-3 px-4 text-left text-primary border border-minimal focus:ring-2 focus:ring-primary-500 transition-all duration-300 ${className}`}
        onClick={toggleDropdown}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className="col-start-1 row-start-1 flex items-center gap-3 pr-6 w-full">
          {selectedUser ? (
            <>
              {selectedUser.img && (
                <img
                  src={selectedUser.img}
                  alt={selectedUser.label}
                  className="w-6 h-6 rounded-full"
                />
              )}
              <span className="block text-sm">{selectedUser.label}</span>
            </>
          ) : (
            <span className="text-secondary text-sm">{placeholder}</span>
          )}
        </span>
        <Icon
          icon={icon}
          className={`col-start-1 row-start-1 w-6 h-6 justify-self-end text-secondary transform transition-transform duration-300 min-w-6 min-h-6 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <ul
          ref={listRef}
          className={`absolute z-10 min-w-full w-max p-3 rounded-xl border border-minimal bg-surface-0 flex flex-col gap-2 max-h-72 overflow-y-auto ${
            dropUp ? "bottom-full mb-2" : "top-full mt-2"
          }`}
          role="listbox"
        >
          {users.map((user) => (
            <li
              key={user.id}
              className={`relative rounded-xl cursor-pointer py-3 px-4 flex items-center gap-3 text-primary select-none hover:bg-surface-1 ${
                selectedUser && selectedUser.id === user.id
                  ? "bg-surface-1"
                  : "bg-surface-0"
              }`}
              onClick={() => selectUser(user)}
              role="option"
            >
              {user.img && (
                <img
                  src={user.img}
                  alt={user.label}
                  className="w-5 h-5 rounded-full"
                />
              )}
              <div className="flex items-center justify-between gap-2 w-full">
                <span className="text-ellipsis-1 text-sm">{user.label}</span>
                {selectedUser && selectedUser.id === user.id && (
                  <img src={iconChecked} alt="Checked" />
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;
