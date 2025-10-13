package com.example.HRM.DTO;

import lombok.*;

@Data
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class ExperienceDetailsDTO
{
    private String empId;
    private String overallExperience;
    private String previousCompanyName;
    private String previousOrgEmploymentDuration;
    private String previousOrgJoiningDate;
    private String previousOrgRelievingDate;
    private String previousOrgDesignation;
}
