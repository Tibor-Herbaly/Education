package hu.her.education.dto.incoming;

import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
public class CreateVerbCommand {
    public String hu;
    public String infinitiv;
    public String prasens;
    public String prateritum;
    public String perfekt;
}