"use client";
import { Card } from "./ui/card";
import { useState } from "react";
import { Checkbox } from "./ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { ScrollArea } from "./ui/scroll-area";
import { Button } from "./ui/button";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";

const TodoList = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [open, setOpen] = useState(false);
  return (
    <div>
      <h1 className="text-lg font-medium text-center text-gray-200 pb-4">Todo List</h1>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button className="w-full">
            <CalendarIcon />
            {date ? format(date, "PPP") : <span>Pick a date</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent>
          <Calendar
            mode="single"
            selected={date}
            onSelect={(selectedDate: Date | undefined) => {
              setDate(selectedDate);
              setOpen(false);
            }}
            className="p-0 w-auto"
          />
        </PopoverContent>
      </Popover>
      {/* LIST */}
      <ScrollArea className="max-h-[400px] mt-4 overflow-y-auto">
        <div className="flex flex-col gap-4">
          {/* LIST ITEM */}
          <Card className="p-4">
            <div className="flex items-center gap-4">
              <Checkbox id="item1" defaultChecked />
              <label
                htmlFor="item1"
                className="text-sm font-medium text-muted-foreground"
              >
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odit,{" "}
              </label>
            </div>
          </Card>
          {/* LIST ITEM */}
          <Card className="p-4">
            <div className="flex items-center gap-4">
              <Checkbox id="item1" defaultChecked />
              <label
                htmlFor="item1"
                className="text-sm font-medium text-muted-foreground"
              >
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odit,{" "}
              </label>
            </div>
          </Card>
          {/* LIST ITEM */}
          <Card className="p-4">
            <div className="flex items-center gap-4">
              <Checkbox id="item1" defaultChecked />
              <label
                htmlFor="item1"
                className="text-sm font-medium text-muted-foreground"
              >
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odit,{" "}
              </label>
            </div>
          </Card>
          {/* LIST ITEM */}
          <Card className="p-4">
            <div className="flex items-center gap-4">
              <Checkbox id="item1" />
              <label
                htmlFor="item1"
                className="text-sm font-medium text-muted-foreground"
              >
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odit,{" "}
              </label>
            </div>
          </Card>
          {/* LIST ITEM */}
          <Card className="p-4">
            <div className="flex items-center gap-4">
              <Checkbox id="item1" defaultChecked />
              <label
                htmlFor="item1"
                className="text-sm font-medium text-muted-foreground"
              >
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odit,{" "}
              </label>
            </div>
          </Card>
          {/* LIST ITEM */}
          <Card className="p-4">
            <div className="flex items-center gap-4">
              <Checkbox id="item1" />
              <label
                htmlFor="item1"
                className="text-sm font-medium text-muted-foreground"
              >
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odit,{" "}
              </label>
            </div>
          </Card>
          {/* LIST ITEM */}
          <Card className="p-4">
            <div className="flex items-center gap-4">
              <Checkbox id="item1" />
              <label
                htmlFor="item1"
                className="text-sm font-medium text-muted-foreground"
              >
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odit,{" "}
              </label>
            </div>
          </Card>
          {/* LIST ITEM */}
          <Card className="p-4">
            <div className="flex items-center gap-4">
              <Checkbox id="item1" defaultChecked />
              <label
                htmlFor="item1"
                className="text-sm font-medium text-muted-foreground"
              >
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odit,{" "}
              </label>
            </div>
          </Card>
          {/* LIST ITEM */}
          <Card className="p-4">
            <div className="flex items-center gap-4">
              <Checkbox id="item1" />
              <label
                htmlFor="item1"
                className="text-sm font-medium text-muted-foreground"
              >
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odit,{" "}
              </label>
            </div>
          </Card>
        </div>
      </ScrollArea>
    </div>
  );
};

export default TodoList;
