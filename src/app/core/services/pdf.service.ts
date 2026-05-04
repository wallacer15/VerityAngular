import { Injectable } from '@angular/core';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { FullRegistration } from '../models/registration.model';
import { formatCurrency, formatDateTimeBr } from '../../shared/utils/currency';

type Row = [string, string];

function buildPersonalRows(data: FullRegistration['personal']): Row[] {
  const rows: Row[] = [
    ['Nome Completo', data.nome],
    ['Data de Nascimento', data.dataNascimento],
    ['CPF', data.cpf],
    ['Telefone', data.telefone],
  ];
  if (data.email) {
    rows.push(['Email', data.email]);
  }
  return rows;
}

function buildAddressRows(data: FullRegistration['address']): Row[] {
  return [
    ['CEP', data.cep],
    ['Endereço', data.endereco],
    ['Bairro', data.bairro],
    ['Cidade', data.cidade],
    ['Estado', data.estado],
  ];
}

function buildProfessionalRows(data: FullRegistration['professional']): Row[] {
  const rows: Row[] = [
    ['Empresa', data.empresa],
    ['Profissão', data.profissao],
    ['Salário', formatCurrency(data.salario)],
  ];
  if (data.tempoEmpresa) {
    rows.push(['Tempo de Empresa', data.tempoEmpresa]);
  }
  return rows;
}

@Injectable({ providedIn: 'root' })
export class PdfService {
  createDoc(): jsPDF {
    return new jsPDF();
  }

  exportRegistration(data: FullRegistration, filename = 'cadastro.pdf'): void {
    const doc = this.createDoc();

    doc.setFontSize(18);
    doc.text('Resumo do Cadastro', 14, 20);

    doc.setFontSize(10);
    doc.setTextColor(120);
    doc.text(`Exportado em ${formatDateTimeBr(new Date())}`, 14, 28);
    doc.setTextColor(0);

    let cursorY = 36;

    cursorY = this.section(doc, 'Dados Pessoais', buildPersonalRows(data.personal), cursorY);
    cursorY = this.section(doc, 'Informações Residenciais', buildAddressRows(data.address), cursorY);
    cursorY = this.section(
      doc,
      'Informações Profissionais',
      buildProfessionalRows(data.professional),
      cursorY,
    );

    doc.save(filename);
  }

  private section(doc: jsPDF, title: string, rows: Row[], startY: number): number {
    doc.setFontSize(13);
    doc.text(title, 14, startY);
    autoTable(doc, {
      startY: startY + 4,
      head: [['Campo', 'Valor']],
      body: rows,
      theme: 'grid',
      headStyles: { fillColor: [37, 99, 235] },
      styles: { fontSize: 10, cellPadding: 3 },
      columnStyles: { 0: { cellWidth: 60, fontStyle: 'bold' } },
    });
    const lastY = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY;
    return (lastY ?? startY) + 12;
  }
}
