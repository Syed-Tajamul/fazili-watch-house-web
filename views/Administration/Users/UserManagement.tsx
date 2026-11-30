"use client";

import React from "react";

import { UserQuery } from "@/apiService";
import type { IAdminUser } from "@/apiService/user/userTypes";
import Label from "@/components/Labels/Labels";
import Table from "@/components/table/Table";

interface UserManagementProps {
  users: IAdminUser[];
}

export const UserManagement: React.FC<UserManagementProps> = ({ users }) => {
  const toggleUserStatusMut = UserQuery.useMutationUpdateAdminUserStatus();

  return (
    <div className="bg-white border border-border-cream rounded-[5px] p-6">
      <h2 className="text-lg font-bold mb-4">Users ({users.length})</h2>
      <Table
        emptyText="No users found."
        header={[
          { key: "name", title: "Name" },
          { key: "email", title: "Email" },
          { key: "role", title: "Role" },
          { key: "status", title: "Status" },
          { key: "action", title: "Action" },
        ]}
        data={users.map((u) => ({
          name: `${u.firstName} ${u.lastName}`,
          email: u.email,
          role: u.role,
          status: (
            <Label variant={u.isActive !== false ? "success" : "error"}>
              {u.isActive !== false ? "Active" : "Inactive"}
            </Label>
          ),
          action: (
            <button
              type="button"
              onClick={() =>
                toggleUserStatusMut.mutate({
                  id: u.id,
                  isActive: u.isActive === false,
                })
              }
              className="text-xs underline cursor-pointer hover:text-ink"
            >
              {u.isActive !== false ? "Deactivate" : "Activate"}
            </button>
          ),
        }))}
      />
    </div>
  );
};

export default UserManagement;
