package com.todo.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.todo.DTO.LoginDTO;
import com.todo.DTO.UserDTO;
import com.todo.Entity.User;
import com.todo.Service.UserService;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:5174")
public class UserController {
	
	@Autowired
	private UserService userService;

	@PostMapping("/register")
	public String addUser(@RequestBody UserDTO dto) {
		return userService.addUser(dto);
		
	}
	
	@PostMapping("/login")
	public User login(@RequestBody LoginDTO dto) {
		return userService.login(dto);
	}
}
