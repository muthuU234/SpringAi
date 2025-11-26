package com.example.demo.Contoller;

import org.springframework.ai.chat.model.ChatResponse;
import org.springframework.ai.chat.model.Generation;
import org.springframework.ai.chat.prompt.Prompt;
import org.springframework.ai.ollama.OllamaChatModel;
import org.springframework.ai.ollama.api.OllamaApi;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/ollama")
@CrossOrigin(origins ="http://localhost:5174")
public class OverallController {

	public final OllamaChatModel chatmodel;
	
	public OverallController(OllamaChatModel chatmodel) {
		this.chatmodel=chatmodel;
	}
    
	@PostMapping("/api/{message}")
	public ResponseEntity<String> OllamaPrompt(@PathVariable String message){
		
		Prompt p= new Prompt(message);
		ChatResponse response=chatmodel.call(p);
		String value=response.getResult().getOutput().getText();
		
		return ResponseEntity.status(200).body(value);
	}
	

}
