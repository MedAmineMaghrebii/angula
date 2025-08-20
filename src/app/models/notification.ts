export class Notification {
  idNotification?: number;
  dateEnvoi: string;
  message: string;

  constructor(dateEnvoi: string, message: string, idNotification?: number) {
    this.dateEnvoi = dateEnvoi;
    this.message = message;
    if (idNotification !== undefined) {
      this.idNotification = idNotification;
    }
  }
}
