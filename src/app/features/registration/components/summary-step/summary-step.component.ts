import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { IconComponent } from '../../../../shared/components/icon/icon.component';
import { RegistrationStore } from '../../../../core/store/registration.store';
import { PdfService } from '../../../../core/services/pdf.service';
import { formatCurrency } from '../../../../shared/utils/currency';

interface SummaryRow {
  label: string;
  value: string;
}

interface SummarySection {
  title: string;
  icon: 'user' | 'map-pin' | 'briefcase';
  rows: SummaryRow[];
}

@Component({
  selector: 'app-summary-step',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './summary-step.component.html',
})
export class SummaryStepComponent {
  private readonly store = inject(RegistrationStore);
  private readonly pdf = inject(PdfService);

  protected readonly sections = computed<SummarySection[]>(() => {
    const personal = this.store.personal();
    const address = this.store.address();
    const professional = this.store.professional();

    const sections: SummarySection[] = [];

    if (personal) {
      sections.push({
        title: 'Dados Pessoais',
        icon: 'user',
        rows: [
          { label: 'Nome Completo', value: personal.nome },
          { label: 'Data de Nascimento', value: personal.dataNascimento },
          { label: 'CPF', value: personal.cpf },
          { label: 'Telefone', value: personal.telefone },
          { label: 'Email', value: personal.email },
        ],
      });
    }
    if (address) {
      sections.push({
        title: 'Informações Residenciais',
        icon: 'map-pin',
        rows: [
          { label: 'CEP', value: address.cep },
          { label: 'Endereço', value: address.endereco },
          { label: 'Bairro', value: address.bairro },
          { label: 'Cidade', value: address.cidade },
          { label: 'Estado', value: address.estado },
        ],
      });
    }
    if (professional) {
      sections.push({
        title: 'Informações Profissionais',
        icon: 'briefcase',
        rows: [
          { label: 'Empresa', value: professional.empresa },
          { label: 'Profissão', value: professional.profissao },
          { label: 'Salário', value: formatCurrency(professional.salario) },
          { label: 'Tempo de Empresa', value: professional.tempoEmpresa || '—' },
        ],
      });
    }

    return sections;
  });

  protected exportPdf(): void {
    const data = this.store.fullRegistration();
    if (!data) {
      return;
    }
    this.pdf.exportRegistration(data);
  }
}
