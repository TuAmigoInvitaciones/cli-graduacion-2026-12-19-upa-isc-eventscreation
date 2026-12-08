import { createSlice } from '@reduxjs/toolkit';

export interface Graduate {
    id: string;
    name: string;
}

export interface Career {
    id: string;
    name: string;
    graduates: Graduate[];
}

interface GraduatesState {
    careers: {
        isc: Career;
    };
}

const initialState: GraduatesState = {
    careers: {
        isc: {
            id: 'isc',
            name: 'Ingeniería en Sistemas Computacionales',
            graduates: [
                { id: 'isc-1', name: 'Alan Emmanuel Hernandez Hernandez' },
                { id: 'isc-2', name: 'Alan Leonardo López Valdez' },
                { id: 'isc-3', name: 'Alberto Lopez Nava' },
                { id: 'isc-4', name: 'Alejandro Viramontes Juarez' },
                { id: 'isc-5', name: 'Alexander Yeroslav Salas Gutiérrez' },
                { id: 'isc-6', name: 'Alfredo Sánchez Esparza' },
                { id: 'isc-7', name: 'Andrea Mariana Surdez Espeleta' },
                { id: 'isc-8', name: 'Andrei Torres Sanchez' },
                { id: 'isc-9', name: 'Angel Issac Nuñez Hernandez' },
                { id: 'isc-10', name: 'Armando Guadarrama Jiménez' },
                { id: 'isc-11', name: 'Carlos Emanuel Muñiz Sánchez' },
                { id: 'isc-12', name: 'César Eduardo Silva Gutiérrez' },
                { id: 'isc-13', name: 'Daniel Alejandro Villanueva Ambriz' },
                { id: 'isc-14', name: 'Daniela Michelle Estopiñan Salazar' },
                { id: 'isc-15', name: 'Dante Bernal Guerrero' },
                { id: 'isc-16', name: 'Dante Jehudiel Velarde Torres' },
                { id: 'isc-17', name: 'David Bello Flores' },
                { id: 'isc-18', name: 'Deisy Franco Herrera' },
                { id: 'isc-19', name: 'Derek Alan Alaffita Torres' },
                { id: 'isc-20', name: 'Diego Fernandez Martinez' },
                { id: 'isc-21', name: 'Diego Vera Guerra' },
                { id: 'isc-22', name: 'Emiliano García Ramírez' },
                { id: 'isc-23', name: 'Emilio Torres Valadez' },
                { id: 'isc-24', name: 'Evelyn Montserrat Villarreal Sánchez' },
                { id: 'isc-25', name: 'Fernando David Arredondo Baez' },
                { id: 'isc-26', name: 'Francisco Javier Hermosillo Avila' },
                { id: 'isc-27', name: 'Iker Uriel Ramirez Lopez' },
                { id: 'isc-28', name: 'Irina Monserrat Michaca Fuentes' },
                { id: 'isc-29', name: 'Ismael Díaz De León Chiquito' },
                { id: 'isc-30', name: 'Jennifer Paola Diaz Ortiz' },
                { id: 'isc-31', name: 'Jessica Ximena Medina Gutiérrez' },
                { id: 'isc-32', name: 'Joav Emmanuel Zermeño Medina' },
                { id: 'isc-33', name: 'Joel Alberto Acevedo Moreno' },
                { id: 'isc-34', name: 'Jorge Luis Gonzalez Hernandez' },
                { id: 'isc-35', name: 'Jorge Ricardo Rivera Cañedo' },
                { id: 'isc-36', name: 'José Alberto Ponce Molina' },
                { id: 'isc-37', name: 'José Alejandro Ruiz Muro' },
                { id: 'isc-38', name: 'Jose Manuel Ortiz Medrano' },
                { id: 'isc-39', name: 'José Miguel Villegas Garcia' },
                { id: 'isc-40', name: 'Juan Jesús Rodríguez Arellano' },
                { id: 'isc-41', name: 'Juan Ramón Vazquez Rios' },
                { id: 'isc-42', name: 'Juan Salazar Orozco' },
                { id: 'isc-43', name: 'Karen Guadalupe Juárez López' },
                { id: 'isc-44', name: 'Karol Guadalupe Gloria Quezada' },
                { id: 'isc-45', name: 'Kevin Enrique Avalos Rodriguez' },
                { id: 'isc-46', name: 'Kevin Olaf Quezada Vieyra' },
                { id: 'isc-47', name: 'Leoncio de Jesus Medina Davila' },
                { id: 'isc-48', name: 'Luis Daniel Vidales Padilla' },
                { id: 'isc-49', name: 'Luis Fernando Flores Jauregui' },
                { id: 'isc-50', name: 'Marco Isai Martinez Moreno' },
                { id: 'isc-51', name: 'Marco Polo Muñoz Nájera' },
                { id: 'isc-52', name: 'Maria Alejandra Ferraez Reyes' },
                { id: 'isc-53', name: 'María Elena Linares Rebollar' },
                { id: 'isc-54', name: 'María Julieta Cruz Saucedo' },
                { id: 'isc-55', name: 'Naomi Jaqueline Esparza Barrios' },
                { id: 'isc-56', name: 'Naoki Armando Yamabe Rivera' },
                { id: 'isc-57', name: 'Natalia Noemi Gonzalez Cruz' },
                { id: 'isc-58', name: 'Nimrod Ihandiv Marquez Montejano' },
                { id: 'isc-59', name: 'Omar Alejandro Dueñas Cervantes' },
                { id: 'isc-60', name: 'Priscila Noemí Araiza de Anda' },
                { id: 'isc-61', name: 'Raul Eduardo Azcona Pedroza' },
                { id: 'isc-62', name: 'Ricardo Vázquez Enciso' },
                { id: 'isc-63', name: 'Santiago Alonso Silva Pedroza' },
                { id: 'isc-64', name: 'Sayuri Luriel Valle Escobar' },
                { id: 'isc-65', name: 'Sebastian Roman Gutierrez' },
                { id: 'isc-66', name: 'Surisaday Landeros Loera' },
                { id: 'isc-67', name: 'Vaneza De Luna Martínez' },
                { id: 'isc-68', name: 'Victor Jared Sandoval Salgado' },
            ]
        }
    }
};

const graduatesSlice = createSlice({
    name: 'graduates',
    initialState,
    reducers: {
        // Reducers for potential runtime modifications (adding, updating if needed)
    }
});

export default graduatesSlice.reducer;
