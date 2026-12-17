import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IgxLabelDirective } from '@infragistics/igniteui-angular/input-group';
import { IgxSelectComponent, IgxSelectItemComponent } from '@infragistics/igniteui-angular/select';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, IgxSelectComponent, IgxSelectItemComponent, IgxLabelDirective],
})
export class Home {
  protected readonly selected = signal('Orange');
}
