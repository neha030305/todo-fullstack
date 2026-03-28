package com.todo.DTO;
import lombok.*;
import java.time.LocalDate;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class TaskDTO {

	private String title;
    private String description;
    private String status;
    private String priority;
    private LocalDate dueDate;

    private Long userId;
}
