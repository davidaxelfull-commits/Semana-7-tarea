import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Res,
} from '@nestjs/common';
import type { Response } from 'express';
import PDFDocument from 'pdfkit';
import { EventosService } from './eventos.service';
import { CreateEventoDto } from './dto/create-evento.dto';
import { UpdateEventoDto } from './dto/update-evento.dto';

@Controller('eventos')
export class EventosController {
  constructor(private readonly eventosService: EventosService) {}

  @Post()
  create(@Body() createEventoDto: CreateEventoDto) {
    return this.eventosService.create(createEventoDto);
  }

  @Get()
  findAll() {
    return this.eventosService.findAll();
  }

  @Get('reporte/pdf')
  async generarReportePdf(@Res() res: Response) {
    const eventos = await this.eventosService.findAll();
    const doc = new PDFDocument({ margin: 40, size: 'A4' });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      'inline; filename="lista_eventos.pdf"',
    );

    doc.pipe(res);

    doc.fontSize(18).text('Lista de Eventos', { align: 'center' });
    doc.moveDown(2);

    const inicioX = 40;
    let posicionY = doc.y;
    const columnas = {
      numero: inicioX,
      titulo: inicioX + 35,
      fecha: inicioX + 180,
      lugar: inicioX + 270,
      capacidad: inicioX + 395,
      estado: inicioX + 465,
    };

    doc.fontSize(10).font('Helvetica-Bold');
    doc.text('#', columnas.numero, posicionY, { width: 30 });
    doc.text('Título', columnas.titulo, posicionY, { width: 135 });
    doc.text('Fecha', columnas.fecha, posicionY, { width: 80 });
    doc.text('Lugar', columnas.lugar, posicionY, { width: 115 });
    doc.text('Capacidad', columnas.capacidad, posicionY, { width: 60 });
    doc.text('Estado', columnas.estado, posicionY, { width: 75 });

    posicionY += 20;
    doc
      .moveTo(inicioX, posicionY - 5)
      .lineTo(555, posicionY - 5)
      .stroke();
    doc.font('Helvetica');

    eventos.forEach((evento, index) => {
      if (posicionY > 760) {
        doc.addPage();
        posicionY = 40;
      }

      doc.text(String(index + 1), columnas.numero, posicionY, { width: 30 });
      doc.text(evento.titulo, columnas.titulo, posicionY, { width: 135 });
      doc.text(this.formatearFecha(evento.fecha), columnas.fecha, posicionY, {
        width: 80,
      });
      doc.text(evento.lugar, columnas.lugar, posicionY, { width: 115 });
      doc.text(String(evento.capacidad), columnas.capacidad, posicionY, {
        width: 60,
      });
      doc.text(evento.estado, columnas.estado, posicionY, { width: 75 });

      posicionY += 24;
    });

    doc.end();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.eventosService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateEventoDto: UpdateEventoDto) {
    return this.eventosService.update(+id, updateEventoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.eventosService.remove(+id);
  }

  private formatearFecha(fecha: Date): string {
    return new Date(fecha).toLocaleDateString('es-EC');
  }
}
