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
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventosService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const evento_entity_1 = require("./entities/evento.entity");
let EventosService = class EventosService {
    eventoRepository;
    constructor(eventoRepository) {
        this.eventoRepository = eventoRepository;
    }
    async create(createEventoDto) {
        const existe = await this.eventoRepository.findOne({
            where: { titulo: createEventoDto.titulo },
        });
        if (existe) {
            throw new common_1.ConflictException('Ya existe un evento registrado con ese titulo');
        }
        const evento = this.eventoRepository.create(createEventoDto);
        return this.eventoRepository.save(evento);
    }
    async findAll() {
        return this.eventoRepository.find({
            order: { id: 'DESC' },
        });
    }
    async findOne(id) {
        const evento = await this.eventoRepository.findOne({ where: { id } });
        if (!evento) {
            throw new common_1.NotFoundException('Evento no encontrado');
        }
        return evento;
    }
    async update(id, updateEventoDto) {
        const evento = await this.findOne(id);
        if (updateEventoDto.titulo && updateEventoDto.titulo !== evento.titulo) {
            const existe = await this.eventoRepository.findOne({
                where: { titulo: updateEventoDto.titulo },
            });
            if (existe) {
                throw new common_1.ConflictException('Ya existe un evento con ese titulo');
            }
        }
        Object.assign(evento, updateEventoDto);
        return this.eventoRepository.save(evento);
    }
    async remove(id) {
        const evento = await this.findOne(id);
        await this.eventoRepository.remove(evento);
        return {
            message: 'Evento eliminado con exito',
        };
    }
};
exports.EventosService = EventosService;
exports.EventosService = EventosService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(evento_entity_1.Evento)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], EventosService);
//# sourceMappingURL=eventos.service.js.map