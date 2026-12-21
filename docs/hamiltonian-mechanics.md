# Hamilton 역학

# 개요

**Hamilton 역학(Hamiltonian mechanics)** 은 물체의 운동을 위치와 운동량에 대한 1차 미분방정식으로 적는 역학이다. 용수철에 매단 추는 Newton 의 운동 법칙에 따라 2차 방정식 $m\ddot x=-kx$ 를 만족하는데, 운동량 $p=m\dot x$ 를 따로 두면 $\dot x=p/m$ 과 $\dot p=-kx$ 두 개의 1차 방정식이 된다. Hamilton 역학은 에너지 함수 하나에서 이 두 방정식을 얻어, 운동을 위치와 운동량의 평면 위의 흐름으로 다룬다.

# 직관

질량 $m$ 인 입자가 퍼텐셜 $V$ 안에서 움직이는 계의 Lagrange 함수(Lagrangian)는 $L(q,\dot q)=\frac12m\dot q^2-V(q)$ 이고, [변분법](calculus-of-variations.md)에서 작용의 정류 조건인 Euler–Lagrange 방정식(Euler–Lagrange equation)은

$$
m\ddot q=-V'(q)
$$

이다. $q$ 에 대한 2차 방정식이라 해를 적으려면 초기 위치와 초기 속도를 함께 넣어야 한다. 운동량 $p=m\dot q$ 를 독립 변수로 올리면 이 방정식이 $\dot q=p/m$ 과 $\dot p=-V'(q)$ 둘로 갈라지고, 두 식 모두 1차다. 오른쪽에 나오는 두 함수는 $H(q,p)=p^2/2m+V(q)$ 의 편미분이다.

일반 $L$ 에서 같은 바꾸기를 하려면 $p=\partial L/\partial\dot q$ 를 $\dot q$ 에 대해 풀어야 한다. $L$ 이 $\dot q$ 에서 볼록이면 이 식이 한 값으로 풀리고, 그렇게 얻은 $H$ 는 $L$ 의 [볼록 공액](convex-conjugate.md)이다. 위치와 운동량의 쌍 $(q,p)$ 는 [여접다발](cotangent-bundle.md)의 점이다.

# 정의

**Hamilton 함수(Hamiltonian)** 는 Lagrange 함수의 속도 변수에 대한 볼록 공액

$$
H(q,p)=\sup\_{v}\thinspace\lbrack p\cdot v-L(q,v)\rbrack
$$

이다. 이 변환을 Legendre 변환(Legendre transform)이라 한다. $L$ 이 $v$ 에서 강볼록(strongly convex)이면 상한은 $p=\partial L/\partial v$ 를 만족하는 $v$ 하나에서 달성된다.

개요의 용수철에서 $L=\frac12mv^2-\frac12kq^2$ 이고, $pv-L$ 은 $v=p/m$ 에서 최대이므로 $H=p^2/2m+kq^2/2$ 다.

**정준방정식(Hamilton's equations)** 은

$$
\dot q^i=\frac{\partial H}{\partial p\_i},\qquad \dot p\_i=-\frac{\partial H}{\partial q^i}
$$

이다. 용수철에서는 $\dot q=p/m$, $\dot p=-kq$ 로 개요의 두 방정식이다.

좌표를 쓰지 않는 형태는 다음과 같다. [심플렉틱 다양체](symplectic-manifolds.md) $(M,\omega)$ 와 매끄러운 함수 $H\colon M\to\mathbb R$ 에 대해 **Hamilton 벡터장(Hamiltonian vector field)** $X\_H$ 는

$$
\omega(X\_H,\cdot)=dH
$$

로 정해지는 유일한 [벡터장](vector-fields.md)이다. $M=T^\ast N$ 의 표준 좌표 $(q,p)$ 에서 $\omega=\sum\_i dq^i\wedge dp\_i$ 이고 $X\_H$ 의 적분곡선이 정준방정식의 해다. 용수철에서 $X\_H=(p/m)\thinspace\partial\_q-kq\thinspace\partial\_p$ 이고, $\omega(X\_H,\cdot)=(p/m)\thinspace dp+kq\thinspace dq=dH$ 다.

# 성질

## 에너지 보존

$H$ 는 $X\_H$ 의 흐름을 따라 상수다.

$\omega$ 가 반대칭이므로 $dH(X\_H)=\omega(X\_H,X\_H)=0$ 이다. 좌표로 쓰면 $\dot H=\partial\_qH\thinspace\partial\_pH-\partial\_pH\thinspace\partial\_qH=0$ 이다. 용수철의 궤적은 타원 $p^2/2m+kq^2/2=E$ 다.

## 흐름의 심플렉틱 성질

$X\_H$ 의 흐름 $\varphi\_t$ 는 $\omega$ 를 보존한다.

Cartan 공식(Cartan's formula)으로 $\mathcal L\_{X\_H}\omega=d(\iota\_{X\_H}\omega)+\iota\_{X\_H}d\omega$ 이고, 오른쪽 첫 항은 $d(dH)=0$, 둘째 항은 $\omega$ 가 닫혀 있어 $0$ 이다. $m=k=1$ 인 용수철의 흐름은 $(q,p)$ 평면의 회전 $(q,p)\mapsto(q\cos t+p\sin t,-q\sin t+p\cos t)$ 이고 넓이를 보존한다.

위상공간의 차원을 $2n$ 이라 하면 $\omega$ 를 $n$ 번 쐐기곱한 $\omega^n/n!$ 도 보존되고, 위상공간(phase space)의 부피가 흐름에 불변이다. 이 부피가 Liouville 측도(Liouville measure)이고, 그 불변성이 Liouville 정리(Liouville's theorem)다.

## Poisson 괄호

함수 $f,g$ 에 대해 $\lbrace f,g\rbrace=\omega(X\_f,X\_g)$ 로 두면 $\dot f=\lbrace f,H\rbrace$ 이고, $\lbrace f,H\rbrace=0$ 인 $f$ 가 보존량이다. 이 괄호를 Poisson 괄호(Poisson bracket)라 하고, 표준 좌표에서 $\lbrace q,p\rbrace=1$ 이다. 대칭에서 이런 $f$ 를 얻는 것이 [Noether 정리](noether-theorem.md)다. 괄호는 반대칭이고 Jacobi 항등식(Jacobi identity)을 만족하므로 매끄러운 함수들이 [Lie 대수](lie-algebras.md)를 이룬다.

## Lagrange 쪽과의 대응

$L$ 이 $v$ 에서 강볼록이면 $H$ 도 $p$ 에서 볼록이고 $H$ 의 공액이 다시 $L$ 이므로, Lagrange 쪽 해와 Hamilton 쪽 해가 서로 옮겨진다. $L$ 이 볼록이 아니면 공액의 공액이 $L$ 과 달라져, $H$ 에서 $L$ 을 되찾을 수 없다.

# 활용

- [Riemann 계량](riemannian-metrics.md)이 있는 다양체의 여접다발에서 측지선 흐름(geodesic flow)은 $H(q,p)=\frac12g^{ij}p\_ip\_j$ 의 정준방정식이다. 그 해의 밑공간 투영이 [측지선](geodesics.md)이다.
- 심플렉틱 다양체의 Darboux 정리(Darboux theorem)가 점마다 근방에서 좌표를 $(q,p)$ 로 고정해 주므로, 모든 심플렉틱 다양체 위의 흐름을 국소적으로 정준방정식으로 적을 수 있다.
- [심플렉틱 적분기](symplectic-integrators.md)는 한 걸음 옮기는 사상이 $\omega$ 를 보존하는 수치 적분법이다. $m=k=1$ 인 용수철에 걸음 $h$ 의 명시적 Euler 법 $(q,p)\mapsto(q+hp,\thinspace p-hq)$ 를 쓰면 한 걸음마다 $q^2+p^2$ 이 $1+h^2$ 배가 되어 에너지가 계속 는다.
- $L$ 이 속도에서 볼록이면 Legendre 변환으로 $L$ 과 $H$ 를 서로 바꿀 수 있으므로, 같은 운동을 Lagrange 방정식으로도 정준방정식으로도 적을 수 있다.[^1]

[^1]: V. I. Arnold, *Mathematical Methods of Classical Mechanics*, 2nd ed., Springer Graduate Texts in Mathematics 60 (1989), ISBN 978-0-387-96890-2, 3 장과 8 장. Legendre 변환, 정준방정식, 심플렉틱 구조를 다룬다.

# 연관 문서

## 선수지식

- [변분법](calculus-of-variations.md)
- [여접다발](cotangent-bundle.md)

## 더 알아보기

- [Noether 정리](noether-theorem.md)
- [Hamilton–Jacobi 방정식](hamilton-jacobi-equation.md)
- [적분가능계](integrable-systems.md)
- [Hamiltonian Monte Carlo](hamiltonian-monte-carlo.md)
- [심플렉틱 적분기](symplectic-integrators.md)

#differential_geometry #analysis #optimization
