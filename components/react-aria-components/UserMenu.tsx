"use client";

import { Button, Dialog, DialogTrigger, Popover } from "react-aria-components";
import { LogoutButton } from "../LogoutButton";

export function UserMenu({ username = "Logged in" }: { username?: string }) {
  return (
    <DialogTrigger>
      <Button className="cursor-pointer rounded px-3 py-1.5 hover:bg-black/10">
        {username} ▾
      </Button>

      <Popover className="rounded-lg border bg-white p-2 shadow-md">
        <Dialog className="outline-none">
          <LogoutButton />
        </Dialog>
      </Popover>
    </DialogTrigger>
  );
}