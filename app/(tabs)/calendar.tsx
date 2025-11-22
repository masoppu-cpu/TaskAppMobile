import { View, Text, StyleSheet, useColorScheme, FlatList } from 'react-native';
import { useTasks } from '@/contexts/TaskContext';
import { Colors } from '@/constants/colors';
import { formatDate } from '@/utils/date';
import { Task } from '@/types/task';

export default function CalendarScreen() {
  const { tasks } = useTasks();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const tasksWithDueDate = tasks
    .filter((task) => task.dueDate)
    .sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime());

  const renderTask = ({ item }: { item: Task }) => (
    <View style={[styles.taskItem, { borderBottomColor: colors.border }]}>
      <Text style={[styles.date, { color: colors.tint }]}>
        {formatDate(item.dueDate!)}
      </Text>
      <Text
        style={[
          styles.taskTitle,
          { color: colors.text },
          item.completed && styles.completedTask,
        ]}
      >
        {item.title}
      </Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {tasksWithDueDate.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, { color: colors.icon }]}>
            PØMn¿¹¯oBŠ~[“
          </Text>
        </View>
      ) : (
        <FlatList
          data={tasksWithDueDate}
          renderItem={renderTask}
          keyExtractor={(item) => item.id}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
  },
  taskItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  date: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  taskTitle: {
    fontSize: 16,
  },
  completedTask: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },
});
