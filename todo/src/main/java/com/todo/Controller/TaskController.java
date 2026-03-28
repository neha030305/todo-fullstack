package com.todo.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.todo.DTO.TaskDTO;
import com.todo.DTO.TaskUpdateDTO;
import com.todo.Entity.Task;
import com.todo.Service.TaskService;

@RestController
@RequestMapping("/tasks")
@CrossOrigin(origins = "http://localhost:5174")
public class TaskController {
	
	@Autowired
	private TaskService taskService;

	@PostMapping("/add")
	public String addTodo(@RequestBody TaskDTO dto) {
		return taskService.addTask(dto);	
	}
	
	 @GetMapping("/user/{userId}")
	 public List<Task> getTasks(@PathVariable Long userId) {
	    return taskService.getTasksByUser(userId);
	 }
	 
	 @DeleteMapping("/delete/{id}")
	 public String deleteTask(@PathVariable Long id) {
	     return taskService.deleteTask(id);
	 }

	 @PutMapping("/update")
	 public String updateTask(@RequestBody TaskUpdateDTO dto) {
	     return taskService.updateTask(dto);
	  }
}
