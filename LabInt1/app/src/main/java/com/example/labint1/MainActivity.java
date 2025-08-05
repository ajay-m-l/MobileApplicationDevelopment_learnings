package com.example.labint1;

import android.annotation.SuppressLint;
import android.os.Bundle;
import android.os.Handler;
import android.widget.Button;
import android.widget.ProgressBar;
import android.widget.TextView;

import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AlertDialog;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;

import java.util.HashMap;

public class MainActivity extends AppCompatActivity {
    TextView tv;
    ProgressBar pb;
    Button btn;
    int progressStatus=0;

    @SuppressLint("MissingInflatedId")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        tv=findViewById(R.id.textView);
        pb=findViewById(R.id.progressBar);
        btn=findViewById(R.id.button);

        Handler handler=new Handler();

        btn.setOnClickListener(v -> {
            new Thread(()->{
               while(progressStatus<100) {
                   progressStatus += 10;
                   handler.post(() -> {
                       pb.setProgress(progressStatus);
                       tv.setText(progressStatus + "%");
                   });
                   try {
                       Thread.sleep(2000);
                   } catch (InterruptedException e) {
                       throw new RuntimeException(e);
                   }





               }
            }).start();
            if (progressStatus == 100) {
                handler.post(() -> {
                    btn.setEnabled(true);
                    taskCompleted(); // Ensure dialog always runs on UI thread
                });
            }
        });


    }
   public void taskCompleted(){
       AlertDialog.Builder alert=new AlertDialog.Builder(MainActivity.this);
       alert.setTitle("Message");
       alert.setMessage("Completed ,do you want to exxit? ");
       alert.setIcon(R.drawable.ic_launcher_foreground);

       alert.setPositiveButton("yes",((dialog, which) -> finish()));
       alert.setNegativeButton("No" ,((dialog, which) -> dialog.cancel()));
       alert.setNeutralButton("Cancel",((dialog, which) -> dialog.cancel()));

       AlertDialog ad= alert.create();
       ad.show();
   }


}