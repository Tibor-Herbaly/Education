package hu.her.education.dto.incoming;

// A szótárfordításhoz szükséges kérés DTO-ja
public record TranslateRequest(
        String text,
        String from,
        String to
) {}