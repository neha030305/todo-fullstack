package com.todo.Service;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.todo.DTO.TaskDTO;
import com.todo.DTO.TaskUpdateDTO;
import com.todo.Entity.Task;
import com.todo.Entity.User;
import com.todo.Repository.TaskRepo;
import com.todo.Repository.UserRepo;

@Service
public class TaskService {
	
	@Autowired
	private TaskRepo taskRepo;
	
	@Autowired
	private UserRepo userRepo;
	
	 // ✅ ADD TASK
    public String addTask(TaskDTO dto) {

        User user = userRepo.findById(dto.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Task task = new Task();
        task.setTitle(dto.getTitle());
        task.setDescription(dto.getDescription());
        task.setStatus(dto.getStatus());
        task.setPriority(dto.getPriority());
        task.setDueDate(dto.getDueDate());
        task.setUser(user);

        taskRepo.save(task);

        return "Task Added Successfully";
    }

    // ✅ GET TASKS BY USER
    public List<Task> getTasksByUser(Long userId) {
        return taskRepo.findByUserId(userId);
    }

    // ✅ DELETE TASK
    public String deleteTask(Long id) {

        Optional<Task> task = taskRepo.findById(id);

        if (task.isEmpty()) {
            return "Task Not Found";
        }

        taskRepo.deleteById(id);
        return "Task Deleted Successfully";
    }
    
    // ✅ UPDATE TASK
    public String updateTask(TaskUpdateDTO dto) {

        Optional<Task> taskDB = taskRepo.findById(dto.getId());

        if (taskDB.isEmpty()) {
            return "Task Not Found";
        }

        Task task = taskDB.get();

        task.setTitle(dto.getTitle());
        task.setDescription(dto.getDescription());
        task.setStatus(dto.getStatus());
        task.setPriority(dto.getPriority());
        task.setDueDate(dto.getDueDate());

        taskRepo.save(task);

        return "Task Updated Successfully";
    }

}
