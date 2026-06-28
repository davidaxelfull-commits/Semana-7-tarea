import { Repository } from 'typeorm';
import { CreateEventoDto } from './dto/create-evento.dto';
import { UpdateEventoDto } from './dto/update-evento.dto';
import { Evento } from './entities/evento.entity';
export declare class EventosService {
    private readonly eventoRepository;
    constructor(eventoRepository: Repository<Evento>);
    create(createEventoDto: CreateEventoDto): Promise<Evento>;
    findAll(): Promise<Evento[]>;
    findOne(id: number): Promise<Evento>;
    update(id: number, updateEventoDto: UpdateEventoDto): Promise<Evento>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
