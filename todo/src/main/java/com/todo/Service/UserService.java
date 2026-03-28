package com.todo.Service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.todo.DTO.LoginDTO;
import com.todo.DTO.UserDTO;
import com.todo.Entity.User;
import com.todo.Repository.UserRepo;

@Service
public class UserService {
	
	@Autowired
	private UserRepo userRepo;
	
	public String addUser(UserDTO dto) {
		  Optional<User> existing = userRepo.findByEmail(dto.getEmail());

	        if (existing.isPresent()) {
	            return "User already exists";
	        }
		
		User user= new User();
		user.setName(dto.getName());
		user.setEmail(dto.getEmail());
		user.setPassword(dto.getPassword());
		userRepo.save(user);
		return "User Added Successfully";
	}
	
	 // ✅ LOGIN
    public User login(LoginDTO dto) {

        User user = userRepo.findByEmail(dto.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!user.getPassword().equals(dto.getPassword())) {
            throw new RuntimeException("Invalid Password");
        }

        return user;
    }

}
