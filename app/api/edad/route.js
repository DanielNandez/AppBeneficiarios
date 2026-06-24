import { NextResponse } from 'next/server';
import EdadModel from '../../../models/edadModel';

export async function GET() {
  try {
    const data = await EdadModel.getAll();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Error al obtener edad' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { NOMBRE_EDAD } = await request.json();
    await EdadModel.create(NOMBRE_EDAD);
    return NextResponse.json({ message: 'Creado con éxito' }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Error al crear' }, { status: 500 });
  }
}