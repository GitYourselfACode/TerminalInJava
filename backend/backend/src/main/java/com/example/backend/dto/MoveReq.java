package com.example.backend.dto;

public class MoveReq {
    private String toPath;
    private String currPath;
    private String name;

    public String getToPath() { return toPath; }
    public void setToPath() { this.toPath = toPath; }

    public String getCurrPath() { return currPath; }
    public void setCurrPath() { this.currPath = currPath; }

    public String getName() { return name; }
    public void setName() { this.name = name; }
}
