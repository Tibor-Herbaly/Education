package hu.her.education.repository;

import hu.her.education.domain.Verb;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VerbRepository extends JpaRepository<Verb, Long> {

    @Query(value = "SELECT * FROM verbs ORDER BY RAND() LIMIT 10", nativeQuery = true)
    List<Verb> findRandom10();

    @Query(value = "SELECT * FROM verbs ORDER BY RAND() LIMIT 1", nativeQuery = true)
    Verb findRandom();
}