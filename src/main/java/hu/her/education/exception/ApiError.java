package hu.her.education.exception;

public record ApiError(String errorCode, String error, String details) {

}