import { Component, OnInit, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-confirm-login-error',
  templateUrl: './confirm-login-error.component.html',
  styleUrls: ['./confirm-login-error.component.scss']
})
export class ConfirmLoginErrorComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<ConfirmLoginErrorComponent>,
    @Inject(MAT_DIALOG_DATA) public message: string
  ) { }

  ngOnInit(): void {
  }

  onClickNo(): void {
    this.dialogRef.close();
  }
}
