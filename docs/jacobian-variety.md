# Jacobi 다양체

# 개요

**Jacobi 다양체(Jacobian variety)** 는 곡면 위의 점들을 더하고 뺄 수 있게 만든 공간이다. 복소평면을 격자로 접은 도넛 모양 곡면에서는 점을 [복소수](complex-numbers.md)로 적어 더하면 다시 곡면 위의 점이 나오지만, 구멍이 둘 이상인 곡면에는 그런 덧셈이 없다. Jacobi 다양체는 곡면의 점을 적분 값으로 보내 구멍 수만큼의 복소 차원을 가진 토러스에 넣고, 그 토러스의 덧셈으로 점들의 형식적 합을 다룬다.

# 직관

[원환면](torus.md) $\mathbb C/\Lambda$ 에서 점 $p$ 에만 1차 영점을 갖고 점 $q$ 에만 1차 극점을 갖는 유리형 함수는 없다. 어떤 영점과 극점의 배치가 함수에서 오는지 판정하는 조건을 찾는다. 유리형 함수 $f$ 의 영점과 극점을 $p_i$, 차수를 $n_i$ 라 하자. 기본 평행사변형의 경계 $\partial P$ 에서 $z\thinspace df/f$ 를 적분하면 [유수 정리](residue-theorem.md)로 다음 등식이 나온다.

$$
\frac{1}{2\pi i}\oint z\thinspace \frac{df}{f} = \sum n_i p_i
$$

적분은 $\partial P$ 를 한 바퀴 돌고, 합은 영점과 극점 전체에 걸친다. 오른쪽은 영점과 극점의 위치에 차수를 곱해 더한 것이다.

왼쪽에서 마주 보는 두 변의 기여를 맞대면 $f$ 가 [주기함수](elliptic-functions.md)이므로 $df/f$ 가 같고 $z$ 만 주기 $\omega$ 만큼 어긋난다. 그래서 남는 값은 격자 $\Lambda$ 의 원소다. 위치에 차수를 곱해 더한 값을 $\mathbb C/\Lambda$ 의 한 점으로 보면 그 점이 $0$ 이어야 하고, $p-q$ 는 $p=q$ 일 때만 이 조건을 만족한다. 종수가 $g$ 이면 적분할 [미분형식](differential-forms.md)이 $g$ 개이고, 격자는 그 형식들을 곡면의 순환마다 적분한 주기가 만든다. 그래서 배치의 값이 사는 곳이 $g$ 차원 토러스다.

# 정의

## 주기 격자

종수 $g$ 인 콤팩트 [Riemann 곡면](riemann-surfaces.md) $X$ 위의 정칙 $1$ 형식이 이루는 공간 $H^0(X,\Omega^1)$ 는 차원이 $g$ 다. 그 쌍대공간을 $V$ 라 하고, 순환 $\gamma$ 를 각 형식의 $\gamma$ 위 적분으로 보내는 다음 사상을 생각한다.

$$
\gamma \mapsto \left(\omega \mapsto \oint_\gamma \omega\right)
$$

이 사상은 $H_1(X,\mathbb Z)$ 에서 $V$ 로 가는 단사이고, 상 $\Lambda$ 는 계수 $2g$ 인 격자다. 이 격자의 생성원을 형식의 기저로 적은 $g \times 2g$ [행렬](matrices.md)을 **주기 행렬(period matrix)** 이라 한다. $X=\mathbb C/\Lambda$ 이면 $g=1$ 이고 정칙 $1$ 형식은 $dz$ 의 상수배다. $dz$ 를 두 생성 순환 위에서 적분하면 $\Lambda$ 의 생성원 $\omega_1,\omega_2$ 가 나오므로 주기 행렬은 $(\omega_1\thinspace\thinspace \omega_2)$ 이고 주기 격자는 $\Lambda$ 자신이다.

## Jacobi 다양체

**Jacobi 다양체(Jacobian variety)** 는 몫 $J(X) = V/\Lambda$ 다[^1]. $g$ 차원 복소 토러스이고 덧셈으로 아벨군이다. $X=\mathbb C/\Lambda$ 이면 $J(X)=\mathbb C/\Lambda$ 다.

## Abel–Jacobi 사상

기준점 $x_0$ 를 잡고 점 $x$ 를 다음 값으로 보낸다.

$$
\mathrm{AJ}(x) = \left(\omega \mapsto \int_{x_0}^{x}\omega\right) \bmod \Lambda
$$

경로를 바꾸면 값이 $\Lambda$ 의 원소만큼 달라지므로 $J(X)$ 에서는 정해진다. divisor 에는 각 점의 $\mathrm{AJ}$ 값에 계수를 곱해 더한 값을 주고, 차수가 $0$ 이면 이 값이 $x_0$ 의 선택과 무관하다.

이 사상을 Abel–Jacobi 사상(Abel–Jacobi map)이라 한다. $X=\mathbb C/\Lambda$ 이면 $\mathrm{AJ}(x)=x-x_0$ 이고, 직관 절의 배치 $p-q$ 는 점 $p-q\in\mathbb C/\Lambda$ 로 간다.

# 성질

## Abel 정리

Abel 정리(Abel's theorem)에 따르면, 차수 $0$ 인 divisor $D$ 가 주 divisor 일 필요충분조건은 $\mathrm{AJ}(D)=0$ 이다.

한 방향은 직관 절의 계산을 종수 $g$ 로 옮긴 것이다. $D = \mathrm{div}(f)$ 이면 $f$ 를 $\mathbb P^1$ 로 가는 사상으로 보고 $0$ 과 $\infty$ 를 잇는 경로를 당겨 올려 적분값이 주기가 됨을 본다. 반대 방향은 $\mathrm{AJ}(D)=0$ 에서 나오는 자료로 유리형 함수를 구성하는 것이고 Riemann theta 함수를 쓴다.

따라서 $\mathrm{AJ}$ 는 [Picard 군](picard-group.md)의 항등원 성분 $\mathrm{Pic}^0(X)$ 에서 $J(X)$ 로 가는 군 동형을 준다.

## Jacobi 역 정리

Jacobi 역 정리(Jacobi inversion theorem)에 따르면, 차수 $g$ 인 유효 divisor 를 보내는 사상 $\mathrm{Sym}^g X \to J(X)$ 는 전사다. 곧 $J(X)$ 의 어느 점도 곡면 위의 점 $g$ 개로 표현된다.

증명은 일반적인 유효 divisor $D$ 에서 시작한다. 그런 $D$ 는 $h^0(D)=1$ 이라 사상의 미분이 가역이고, 상의 차원이 $g$ 다. $\mathrm{Sym}^g X$ 가 콤팩트라 상은 닫힌 해석적 부분집합이고, 연결된 $g$ 차원 $J(X)$ 안에서 차원이 $g$ 이므로 전체와 같다.

## 편극

주기 행렬은 Riemann 쌍선형 관계를 만족하고, 그 관계가 $J(X)$ 위에 주편극을 준다. 편극을 갖춘 복소 토러스는 사영공간에 매장되므로 $J(X)$ 는 아벨 다양체다. 편극의 theta divisor 는 평행이동을 빼면 $\mathrm{Sym}^{g-1}X$ 의 상이다.

## Torelli 정리

Torelli 정리(Torelli theorem)에 따르면, 편극을 갖춘 $J(X)$ 가 $X$ 를 동형을 무시하고 결정한다.

## 종수 1

$g=1$ 이면 $\mathrm{AJ}: X \to J(X)$ 가 동형이다. [타원곡선](elliptic-curves.md)이 자기 Jacobi 다양체와 같다는 것이 이 경우다.

# 활용

- [Riemann–Roch 정리](riemann-roch.md)에서 특수 divisor 를 다룬다. theta divisor 위의 점이 전역 단면을 여분으로 갖는 류에 대응하고, [Riemann 특이점 정리](riemann-singularity-theorem.md)가 그 여분을 theta 함수의 중복도로 준다.
- 곡선의 유리점을 센다. 수체 위의 곡선에서 $J(X)$ 의 유리점이 [Mordell–Weil 정리](canonical-height.md)로 유한생성이고, 계수가 $g$ 보다 작으면 [Chabauty 방법](chabauty-method.md)이 곡선의 유리점을 유한 개로 묶는다.
- theta 함수를 정의한다. 주기 행렬로 쓴 [theta 급수](theta-series.md)가 $J(X)$ 위의 단면이 되고, [적분가능계](integrable-systems.md)의 해를 이 함수로 적는다.
- 곡면의 모듈라이를 비교한다. Torelli 정리로 [곡선의 모듈라이 공간](moduli-of-curves.md)이 주편극 [아벨 다양체](abelian-varieties.md)의 모듈라이 공간에 들어간다.

[^1]: Phillip Griffiths, Joseph Harris, *Principles of Algebraic Geometry*, Wiley (1978), 2장. 주기 격자, Abel 정리, Jacobi 역 정리가 이 장에 있다.

# 연관 문서

## 선수지식

- [Riemann 곡면](riemann-surfaces.md)
- [Picard 군](picard-group.md)

## 더 알아보기

### 기하

- [Riemann 특이점 정리](riemann-singularity-theorem.md)
- [Prym 다양체](prym-varieties.md)
- [Kummer 곡면](kummer-surfaces.md)
- [Albanese 다양체](albanese-variety.md)
- [중간 Jacobi 다양체](intermediate-jacobian.md)

### 산술

- [Faltings 정리](faltings-theorem.md)
- [Chabauty 방법](chabauty-method.md)

#complex_analysis #algebraic_topology #number_theory
