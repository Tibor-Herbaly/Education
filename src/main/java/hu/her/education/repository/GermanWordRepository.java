package hu.her.education.repository;

import hu.her.education.domain.GermanWord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface GermanWordRepository extends JpaRepository<GermanWord, Long> {


    @Query(value = "SELECT * FROM german_word ORDER BY RAND() LIMIT :limit", nativeQuery = true)
    List<GermanWord> findRandom(@Param("limit") int limit);
}