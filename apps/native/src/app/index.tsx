import { Text, View } from "react-native";

import { TaskCard } from "@/components/task-card";

export default function HomeScreen() {
  return (
    <View className="flex-1 justify-center gap-4 bg-slate-950 px-6">
      <Text className="text-2xl font-bold text-white">Turborepo Native</Text>
      <Text className="text-sm text-slate-400">Expo Router + Uniwind + @repo/shared</Text>
      <TaskCard title="Ship mobile app" status="in_progress" />
    </View>
  );
}
