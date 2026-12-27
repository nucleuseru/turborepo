import type { TaskStatus } from "@repo/shared";
import { TASK_STATUS_LABELS } from "@repo/shared";
import { Text, View } from "react-native";

interface TaskCardProps {
  title: string;
  status: TaskStatus;
}

export function TaskCard({ title, status }: TaskCardProps) {
  return (
    <View className="flex-row items-center justify-between rounded-xl border border-slate-800 bg-slate-900 px-4 py-3">
      <Text className="text-base font-medium text-slate-100">{title}</Text>
      <Text className="text-xs font-semibold text-sky-400">{TASK_STATUS_LABELS[status]}</Text>
    </View>
  );
}
