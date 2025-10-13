package com.example.HRM.ServiceImpl;


import com.example.HRM.Entity.User;
import com.example.HRM.Repository.UserRepository;
import com.example.HRM.Util.UserInfoDetails;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService implements UserDetailsService {

    @Autowired
    UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Optional<User> user= userRepository.findByUsername(username);
        if(user.isEmpty()){
            throw new UsernameNotFoundException("User not found with username: " + user.get().getUsername());
        }
        User registeredUser=user.get();
        return new UserInfoDetails(registeredUser);
    }

}

