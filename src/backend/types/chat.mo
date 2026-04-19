import Common "common";

module {
  public type UserId    = Common.UserId;
  public type Timestamp = Common.Timestamp;

  public type MessageId = Nat;

  public type Message = {
    id         : MessageId;
    senderId   : UserId;
    receiverId : UserId;
    text       : Text;
    createdAt  : Timestamp;
  };

  public type SendMessageRequest = {
    senderId   : UserId;
    receiverId : UserId;
    text       : Text;
  };
};
