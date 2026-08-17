package com.vivahodisha.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.vivahodisha.entity.Wedding;

@Repository
public interface WeddingRepository extends JpaRepository<Wedding, Long> {

    List<Wedding> findByUserId(Long userId);

}