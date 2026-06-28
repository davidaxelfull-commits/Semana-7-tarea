"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventosController = void 0;
const common_1 = require("@nestjs/common");
const pdfkit_1 = __importDefault(require("pdfkit"));
const eventos_service_1 = require("./eventos.service");
const create_evento_dto_1 = require("./dto/create-evento.dto");
const update_evento_dto_1 = require("./dto/update-evento.dto");
let EventosController = class EventosController {
    eventosService;
    constructor(eventosService) {
        this.eventosService = eventosService;
    }
    create(createEventoDto) {
        return this.eventosService.create(createEventoDto);
    }
    findAll() {
        return this.eventosService.findAll();
    }
    async generarReportePdf(res) {
        const eventos = await this.eventosService.findAll();
        const doc = new pdfkit_1.default({ margin: 40, size: 'A4' });
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'inline; filename="lista_eventos.pdf"');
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
    findOne(id) {
        return this.eventosService.findOne(+id);
    }
    update(id, updateEventoDto) {
        return this.eventosService.update(+id, updateEventoDto);
    }
    remove(id) {
        return this.eventosService.remove(+id);
    }
    formatearFecha(fecha) {
        return new Date(fecha).toLocaleDateString('es-EC');
    }
};
exports.EventosController = EventosController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_evento_dto_1.CreateEventoDto]),
    __metadata("design:returntype", void 0)
], EventosController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], EventosController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('reporte/pdf'),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], EventosController.prototype, "generarReportePdf", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], EventosController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_evento_dto_1.UpdateEventoDto]),
    __metadata("design:returntype", void 0)
], EventosController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], EventosController.prototype, "remove", null);
exports.EventosController = EventosController = __decorate([
    (0, common_1.Controller)('eventos'),
    __metadata("design:paramtypes", [eventos_service_1.EventosService])
], EventosController);
//# sourceMappingURL=eventos.controller.js.map