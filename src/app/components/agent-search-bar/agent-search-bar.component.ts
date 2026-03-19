import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-agent-search-bar',
  standalone: true,
  imports: [],
  templateUrl: './agent-search-bar.component.html',
})
export class AgentSearchBarComponent {
  @Output() promptSubmit = new EventEmitter<string>();

  protected promptText = '';

  onSubmit() {
    const prompt = this.promptText.trim();
    if (!prompt) return;

    this.promptSubmit.emit(prompt);
  }
}

