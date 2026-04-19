module {
  public type UserId = Nat;
  public type Timestamp = Int;
  public type SessionToken = Text;

  public type Gender = {
    #male;
    #female;
    #other;
  };

  public type Result<T> = {
    #ok : T;
    #err : Text;
  };
};
