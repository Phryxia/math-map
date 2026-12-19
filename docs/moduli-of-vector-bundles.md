# 벡터다발의 모듈라이 공간

# 개요

**벡터다발의 모듈라이 공간(moduli space of vector bundles)** 은 고정한 매끄러운 사영곡선 위에서 계수와 차수가 정해진 안정 [벡터다발](vector-bundles.md)의 동형류를 점으로 갖는 사영다양체다. 곡선 위 계수 $2$ 인 다발을 모두 모으면, 서로 동형인 다발이 이어지다가 끝점에서만 다른 다발로 바뀌는 족이 있어 두 동형류를 점으로 떼어 놓을 수 없다. 부분다발의 차수를 계수로 나눈 값이 전체보다 작은 다발만 모으면 이런 족이 사라지고, 동형류가 점과 하나씩 짝지어진다.

# 직관

종수 $g\ge 2$ 의 곡선 $C$ 위의 직선다발은 차수로 먼저 나뉘고, 차수가 같은 것끼리는 [Jacobi 다양체](jacobian-variety.md)의 점과 하나씩 짝지어진다. 계수를 $2$ 로 올려 같은 일을 하려고 차수 $0$, 계수 $2$ 의 다발을 전부 모아 본다.

차수 $0$ 의 직선다발 $L$ 을 하나 잡고 다음 확장을 본다.

$$
0\to L\to E\to L^{-1}\to 0
$$

이 확장을 정하는 데이터는 $H^1(C,L^2)$ 의 원소 $e$ 다. $e$ 를 $te$ 로 바꾼 확장에서 나오는 다발은 $t\neq 0$ 에서 모두 서로 동형이고, $t=0$ 에서는 확장이 쪼개져 $L\oplus L^{-1}$ 이 된다. 매개변수 $t$ 를 따라가면 같은 동형류가 계속 나오다가 끝점에서만 다른 동형류가 나온다.

동형류를 점으로 갖는 공간에서 이 족은 한 점에 머물다가 끝점에서 다른 점으로 뛴다. 두 점은 서로 분리되지 않으므로 다발을 전부 모은 공간은 Hausdorff 가 아니다. 뛰는 쪽을 빼거나 두 점을 하나로 합쳐야 하고, 그 판단에 쓰는 수는 부분다발의 차수를 계수로 나눈 값이다. 위의 $L\subset E$ 는 이 값이 $E$ 와 같다.

# 정의

벡터다발 $E$ 의 **기울기(slope)** 는 다음 값이다.

$$
\mu(E)=\frac{\deg E}{\mathrm{rk}\thinspace E}
$$

$\deg E$ 는 [행렬식](determinants.md) 직선다발의 차수이고 $\mathrm{rk}\thinspace E$ 는 계수다.

$E$ 가 **안정(stable)** 이라는 것은 모든 참 부분다발 $F\subset E$ 에 대해 $\mu(F)\lt\mu(E)$ 라는 것이고, **반안정(semistable)** 은 $\mu(F)\le\mu(E)$ 다.

직관 절의 쪼개지지 않는 확장 $E$ 는 $\mu(E)=0$ 이다. 직선 부분다발은 $L$ 에 들어가거나 $L^{-1}$ 로 $0$ 이 아닌 사상을 가지므로 차수가 $0$ 이하이고, $E$ 는 반안정이다. $L\subset E$ 는 $\mu(L)=0=\mu(E)$ 이므로 $E$ 는 안정이 아니다. $L\oplus L^{-1}$ 도 같은 이유로 반안정이지만 안정이 아니다.

$M(n,d)$ 는 계수 $n$, 차수 $d$ 의 반안정 벡터다발을 S-동치로 나눈 집합이다. **S-동치(S-equivalence)** 는 반안정 다발을 안정 다발의 조로 분해한 결과가 같은 관계다. 분해는 기울기가 같은 안정 다발들이 쌓인 여과에서 나오고, 그 여과의 몫들의 직합의 동형류가 S-동치류를 정한다.

직관 절의 $E$ 는 여과 $L\subset E$ 의 몫이 $L$ 과 $L^{-1}$ 이므로 $L\oplus L^{-1}$ 과 S-동치다. 그래서 $M(2,0)$ 에서 두 다발은 한 점이 되고, 직관 절에서 분리되지 않던 두 점이 이렇게 합쳐진다.

# 성질

## 사영성과 차원

$M(n,d)$ 는 기약 사영다양체다. $n$ 과 $d$ 가 서로소이면 반안정이 안정과 같아지므로 $M(n,d)$ 가 매끄럽고 차원이 $n^2(g-1)+1$ 이다[^1].

구성은 [기하 불변량 이론](geometric-invariant-theory.md)으로 한다. 계수와 차수를 고정한 다발을 큰 차수로 비틀어 사영공간에 심고, 심기의 자유도를 일반선형군의 작용으로 지운다. 기울기 조건이 그 작용에 Hilbert–Mumford 판정을 적용해 나온 안정성과 일치한다.

차원은 변형으로도 센다. 점 $E$ 의 접공간이 $H^1(C,\mathrm{End}\thinspace E)$ 이고, Riemann–Roch 와 $\deg\mathrm{End}\thinspace E=0$ 에서 $\dim H^1-\dim H^0=n^2(g-1)$ 이다. 안정 다발의 $H^0(C,\mathrm{End}\thinspace E)$ 는 스칼라뿐이므로 차원 $1$ 이고, 합이 $n^2(g-1)+1$ 이다.

## 안정 다발의 단순성

안정 다발끼리는 S-동치가 동형과 같다. 안정 벡터다발의 자기준동형은 스칼라 곱뿐이다.

증명은 한 점의 올에서 $\varphi\colon E\to E$ 의 [고윳값](eigenvalues.md) $\lambda$ 를 잡는 데서 시작한다. $\psi=\varphi-\lambda$ 는 그 점에서 가역이 아니므로 동형이 아니고, 계수와 차수가 같은 다발 사이의 단사 사상은 동형이므로 $\psi$ 의 핵 $F$ 는 $0$ 이 아니다. $\psi\neq 0$ 이라 하자. $F$ 는 참 부분다발이므로 $\mu(F)\lt\mu(E)$ 이고, [완전열](exact-sequences.md) $0\to F\to E\to\psi(E)\to 0$ 에서 $\deg$ 와 $\mathrm{rk}$ 가 더해지므로 $\mu(\psi(E))\gt\mu(E)$ 다. 한편 $\psi(E)$ 를 포화한 참 부분다발에 안정성을 적용하면 $\mu(\psi(E))\lt\mu(E)$ 이다. 두 부등식이 모순이므로 $\psi=0$ 이고 $\varphi=\lambda$ 다.

그래서 안정 다발의 자기동형군은 스칼라뿐이고, 기하 불변량 이론의 구성에서 안정 다발의 궤도는 닫혀 있으며 안정자가 스칼라로만 이루어진다.

## Narasimhan–Seshadri 대응

차수 $0$ 의 계수 $n$ 안정 벡터다발의 동형류는 $C$ 의 기본군의 다음 기약 유니터리 표현의 켤레류와 하나씩 대응한다[^2].

$$
\rho\colon\pi_1(C)\to U(n)
$$

대응은 표현에서 평탄 다발을 만들고 그 정칙 구조를 취하는 것이다. 반대 방향은 안정 다발에 평탄 유니터리 접속이 유일하게 있다는 것이고, 증명은 접속의 에너지를 최소화하는 변분 문제를 푼다. 차수가 $0$ 이 아니면 $\pi_1(C)$ 의 표현 대신 곡선에서 점 하나를 뺀 것의 표현으로 바꾸어 같은 대응을 얻는다.

이 대응이 대수기하의 안정성 조건과 위상의 표현 데이터를 같은 집합의 두 기술로 만든다. 대응을 통해 [기본군](fundamental-group.md)의 기약 유니터리 표현 공간에 [사영다양체](projective-varieties.md)의 구조가 생긴다.

# 활용

- 곡선 불변량의 계산. $M(n,d)$ 의 Betti 수와 교차수를 계산하면 곡선의 종수에 따라 달라지는 불변량이 나온다. [유한체](finite-fields.md) 위에서 반안정 다발을 세는 것과 [모듈라이 공간](moduli-space.md)의 코호몰로지를 세는 것이 같은 점화식을 따른다.
- 공형장론의 차원 공식. $M(n,d)$ 위의 행렬식 직선다발의 거듭제곱의 절단 공간의 차원이 Verlinde 공식으로 주어지고, 그 공간이 [Chern–Simons 이론](chern-simons.md)이 곡면에 대응시키는 벡터공간과 같다.
- 적분계. 모듈라이 공간의 [여접다발](cotangent-bundle.md)의 점은 다발과 그 위의 Higgs 장의 쌍, 곧 Higgs 다발이다. 특성다항식을 보내는 사상이 아핀 공간으로 가는 완전 적분계가 되고, 그 일반 섬유가 아벨 다양체다.

[^1]: C. S. Seshadri, "Space of Unitary Vector Bundles on a Compact Riemann Surface", Annals of Mathematics **85** (1967), 303–336.

[^2]: M. S. Narasimhan and C. S. Seshadri, "Stable and Unitary Vector Bundles on a Compact Riemann Surface", Annals of Mathematics **82** (1965), 540–567.

# 연관 문서

## 선수지식

- [벡터다발](vector-bundles.md)
- [기하 불변량 이론](geometric-invariant-theory.md)

## 더 알아보기

- [Hitchin 올뭉치](hitchin-fibration.md)

#algebra #differential_geometry #topology
