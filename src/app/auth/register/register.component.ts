import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
  standalone: true,
  imports: [ReactiveFormsModule, HttpClientModule, CommonModule]
})
export class RegisterComponent implements OnInit {
  registerForm: FormGroup;
  regiones: any[] = [];
  comunas: any[] = [];
  isLoading = false;
  selectedFile: File | null = null;
  passwordsMatch = true; // Validación en tiempo real de contraseñas

  constructor(private fb: FormBuilder, private http: HttpClient, private router: Router) {
    this.registerForm = this.fb.group({
      nombres: ['', Validators.required],
      apellidos: ['', Validators.required],
      rut: ['', [Validators.required, this.rutValidator]], // Validación personalizada para RUT
      email: ['', [Validators.required, Validators.email]],
      fotografia: [null], // Archivo opcional
      password: ['', [Validators.required, Validators.minLength(8)]],
      password_confirmation: ['', Validators.required],
      region_id: ['', Validators.required],
      comuna_id: ['', Validators.required],
      direccion: ['', Validators.required],
      telefono: ['+569', [Validators.required, this.telefonoValidator]], // Validación personalizada para teléfono
      cargo: [''],
      descripcion: ['']
    });
  }

  ngOnInit() {
    this.loadRegions();

    // Escuchar cambios en los campos de contraseña para validación en tiempo real
    this.registerForm.get('password')?.valueChanges.subscribe(() => this.checkPasswords());
    this.registerForm.get('password_confirmation')?.valueChanges.subscribe(() => this.checkPasswords());

    // Loguear el estado del formulario cada vez que cambie
    this.registerForm.valueChanges.subscribe(() => this.logFormControls());
  }

  // Cargar regiones
  loadRegions() {
    this.http.get('http://localhost:8000/api/regions').subscribe({
      next: (data: any) => (this.regiones = data),
      error: (error) => console.error('Error al cargar regiones:', error)
    });
  }

  // Cargar comunas al cambiar región
  onRegionChange(event: Event) {
    const regionId = Number((event.target as HTMLSelectElement).value);
    this.comunas = [];
    this.http.get(`http://localhost:8000/api/regions/${regionId}/comunas`).subscribe({
      next: (data: any) => (this.comunas = data || []),
      error: (error) => console.error('Error al cargar comunas:', error)
    });
  }

  // Manejo del archivo de fotografía
  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) this.selectedFile = file;
  }

  // Enviar el formulario de registro
  async onSubmit() {
    if (this.registerForm.valid) {
      this.isLoading = true;
  
      const formData = new FormData();
  
      // Agrega todos los campos al FormData
      Object.keys(this.registerForm.controls).forEach((key) => {
        const control = this.registerForm.get(key);
        if (control?.value) {
          formData.append(key, control.value);
        }
      });
  
      // Si hay un archivo seleccionado, agrégalo al FormData
      if (this.selectedFile) {
        formData.append('fotografia', this.selectedFile, this.selectedFile.name);
      }
  
      this.http.post('http://localhost:8000/api/register', formData).subscribe({
        next: () => {
          alert('Registro exitoso. Por favor, inicia sesión.');
          this.router.navigate(['/login']);
        },
        error: (error) => {
          console.error('Error en registro:', error);
          alert('Error en el registro. Revisa tus datos.');
        },
        complete: () => (this.isLoading = false),
      });
    } else {
      alert('Por favor, completa todos los campos requeridos correctamente.');
    }
  }
  

  // Validación en tiempo real de contraseñas
  checkPasswords() {
    const password = this.registerForm.get('password')?.value;
    const confirmPassword = this.registerForm.get('password_confirmation')?.value;
    this.passwordsMatch = password === confirmPassword;
    if (!this.passwordsMatch) {
      this.registerForm.get('password_confirmation')?.setErrors({ mismatch: true });
    } else {
      this.registerForm.get('password_confirmation')?.setErrors(null);
    }
  }

  // Validación personalizada para RUT
  rutValidator(control: AbstractControl) {
    const isValid = /^[0-9]+-[0-9Kk]$/.test(control.value);
    return isValid ? null : { invalidRut: true };
  }

  // Validación personalizada para teléfono
  telefonoValidator(control: AbstractControl) {
    const isValid = /^\+569[0-9]{8}$/.test(control.value);
    return isValid ? null : { invalidTelefono: true };
  }

  // Loguear el estado del formulario
  logFormControls() {
    Object.keys(this.registerForm.controls).forEach((key) => {
      const control = this.registerForm.get(key);
      console.log(`Control ${key}:`, {
        value: control?.value,
        valid: control?.valid,
        errors: control?.errors,
        touched: control?.touched,
      });
    });
  }

  // Navegar al home
  navigateToHome() {
    this.router.navigate(['/']);
  }

  convertFileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
      reader.readAsDataURL(file);
    });
  }
}
