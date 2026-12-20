# 적분가능계

# 개요

**적분가능계(integrable system)** 는 보존량이 자유도만큼 있어서 운동을 적분 몇 번으로 풀 수 있는 Hamilton 계다. 직선 위의 입자는 에너지 $p^2/2m+V(q)=E$ 가 보존되므로 $p$ 를 $q$ 의 식으로 풀어 $\dot q=p/m$ 에 넣으면 운동이 적분 하나로 나온다. 자유도가 $n$ 인 [Hamilton 역학](hamiltonian-mechanics.md)의 계에서는 Poisson 괄호가 서로 소멸하는 보존량 $n$ 개가 같은 일을 하고, 운동은 $n$ 차원 [원환면](torus.md) 위의 등속 운동으로 적힌다.

# 직관

직선 위에서 움직이는 질량 $m$ 인 입자의 Hamilton 함수는 $H(q,p)=p^2/2m+V(q)$ 다. 에너지가 일정하므로 운동 내내 $p^2/2m+V(q)=E$ 이고, 여기서 $p=\pm\sqrt{2m(E-V(q))}$ 다. 이것을 $\dot q=p/m$ 에 넣으면

$$
t=\int\frac{dq}{\sqrt{2(E-V(q))/m}}
$$

이고, 적분 하나를 계산한 뒤 $t$ 와 $q$ 의 관계를 뒤집으면 운동이 정해진다.

자유도가 둘이면 상태가 $(q^1,q^2,p\_1,p\_2)$ 네 개이고 에너지가 일정하다는 식 하나로는 하나만 줄어든다. 남은 세 변수로는 위의 계산을 되풀이할 수 없다. 운동 내내 일정한 양 $F$ 를 하나 더 찾아 $F=c$ 를 더하면 상태가 2차원 집합 안에 갇힌다.

그 2차원 집합 위에 좌표를 잡으려면 $H$ 의 흐름과 $F$ 의 흐름을 각각 따라가 두 방향을 써야 한다. 이때 $H$ 의 흐름이 $F$ 를 바꾸지 않고 $F$ 의 흐름이 $H$ 를 바꾸지 않아야 두 흐름이 집합을 벗어나지 않는다. 두 요구가 모두 $\lbrace H,F\rbrace=0$ 이고, 이 조건에서 두 흐름은 순서를 바꿔도 같은 점에 닿는다. 그래서 집합의 한 점을 기준으로 두 흐름을 시간 $(t\_1,t\_2)$ 만큼 따라간 점을 $(t\_1,t\_2)$ 로 적으면 좌표가 된다.

집합이 유계이고 한 조각이면 두 방향으로 계속 흘러도 집합을 벗어나지 못하므로 어떤 $(t\_1,t\_2)\ne(0,0)$ 에서 처음 자리로 돌아온다. 돌아오는 시간들은 평면의 격자를 이루고, 집합은 평면을 그 격자로 접은 2차원 원환면이다. 원환면의 두 각 $\theta^1,\theta^2$ 로 적으면 흐름은 $\dot\theta^i=\mathrm{const}$ 인 등속 운동이고 적분을 계산할 것이 남지 않는다.

# 정의

적분가능계는 보존량이 자유도만큼 있고 그 보존량들이 서로 Poisson 괄호로 소멸하는 Hamilton 계다. $2n$ 차원 [심플렉틱 다양체](symplectic-manifolds.md) $(M,\omega)$ 와 매끄러운 함수 $F\_1,\dots,F\_n\colon M\to\mathbb R$ 이 다음 둘을 만족하면 $(M,\omega,F)$ 를 **적분가능계**라 한다.

$$
\lbrace F\_i,F\_j\rbrace=0\qquad (1\le i,j\le n)
$$

그리고 $dF\_1,\dots,dF\_n$ 이 $M$ 의 조밀한 열린집합에서 선형독립이다. 첫 조건을 **대합성(involutivity)**, 둘째를 **독립성(independence)** 이라 한다. $F\_1=H$ 로 두면 나머지 $F\_2,\dots,F\_n$ 이 $H$ 의 흐름의 보존량이다.

다음 두 개의 독립 진동자에 $F\_1=H$, $F\_2=\frac12(p\_2^2+q\_2^2)$ 를 잡는다.

$$
H=\frac12(p\_1^2+q\_1^2)+\frac12(p\_2^2+q\_2^2)
$$

그러면 $\lbrace F\_1,F\_2\rbrace=0$ 이고, $dF\_1=(q\_1,p\_1,q\_2,p\_2)$ 와 $dF\_2=(0,0,q\_2,p\_2)$ 는 $(q\_1,p\_1)\ne(0,0)$ 이고 $(q\_2,p\_2)\ne(0,0)$ 인 곳에서 독립이다.

$F=(F\_1,\dots,F\_n)\colon M\to\mathbb R^n$ 의 정칙값 $c$ 에 대한 올 $M\_c=F^{-1}(c)$ 의 콤팩트 연결 성분을 **Liouville 원환면(Liouville torus)** 이라 한다. 두 진동자에서 $F=(c\_1,c\_2)$, $c\_1\gt c\_2\gt 0$ 의 올은 $(q\_1,p\_1)$ 평면의 반지름 $\sqrt{2(c\_1-c\_2)}$ 인 원과 $(q\_2,p\_2)$ 평면의 반지름 $\sqrt{2c\_2}$ 인 원의 곱이다.

$M\_c$ 의 근방 $U$ 에서 좌표 $(I\_1,\dots,I\_n,\theta^1,\dots,\theta^n)$ 이

$$
\omega=\sum\_{i=1}^n d\theta^i\wedge dI\_i,\qquad H=H(I\_1,\dots,I\_n)
$$

를 만족하고 각 $\theta^i$ 가 $\mathbb R/2\pi\mathbb Z$ 값이면 $(I,\theta)$ 를 **작용-각 좌표(action-angle coordinates)** 라 한다. $I$ 가 작용 변수(action variable), $\theta$ 가 각 변수(angle variable)다. 여기서 $\omega$ 의 부호는 $(\theta,I)$ 가 $(q,p)$ 자리에 오도록 정했다.

진동자 하나 $H=\frac12(p^2+q^2)$ 에서 $q=\sqrt{2I}\sin\theta$, $p=\sqrt{2I}\cos\theta$ 로 두면 $dq\wedge dp=d\theta\wedge dI$ 이고 $H=I$ 다. 작용 $I$ 는 준위원 $H=E$ 가 둘러싼 넓이 $2\pi E$ 를 $2\pi$ 로 나눈 값이다.

# 성질

## Arnold–Liouville 정리

$M\_c$ 가 콤팩트하고 연결되어 있으면 $M\_c$ 는 $\mathbb T^n=\mathbb R^n/\mathbb Z^n$ 과 미분동형이고, $M\_c$ 의 근방에 작용-각 좌표가 있다. 그 좌표에서 흐름은 $\dot I=0$, $\dot\theta^i=\partial H/\partial I\_i$ 다. 이것이 Arnold–Liouville 정리(Arnold–Liouville theorem)다.[^1]

$dF\_j(X\_{F\_i})=\lbrace F\_j,F\_i\rbrace=0$ 이므로 $F\_j$ 가 $X\_{F\_i}$ 의 흐름에 일정하고, $X\_{F\_i}$ 는 $M\_c$ 에 접한다. 또 $\lbrack X\_{F\_i},X\_{F\_j}\rbrack=X\_{\lbrace F\_i,F\_j\rbrace}=0$ 이므로 흐름들이 교환한다. 독립성으로 $X\_{F\_1},\dots,X\_{F\_n}$ 이 $n$ 차원 접공간을 채우므로 흐름들을 모은 $\mathbb R^n$ 의 작용이 $M\_c$ 에 추이적이고 국소적으로 자유롭다.

$\mathbb R^n$ 이 콤팩트 연결 다양체에 추이적으로 작용하면 한 점의 안정자(stabilizer)는 이산 부분군, 곧 완전계수 격자 $\Lambda\subset\mathbb R^n$ 이고 $M\_c\cong\mathbb R^n/\Lambda$ 다. 격자의 기저를 $\mathbb Z^n$ 의 기저로 옮기면 $\mathbb T^n$ 이 된다.

작용 변수는 올의 1차 호몰로지 기저 $\gamma\_1,\dots,\gamma\_n$ 과 $d\lambda=\omega$ 인 1형식 $\lambda$ 에 대해

$$
I\_i(c)=\frac1{2\pi}\oint\_{\gamma\_i}\lambda
$$

로 정한다. 올이 Lagrangian 이므로 $\lambda$ 의 적분은 $\gamma\_i$ 를 올 안에서 움직여도 변하지 않고, 따라서 $I\_i$ 가 $c$ 만의 함수다. 각 변수는 $I$ 를 좌표로 하는 생성함수의 편미분으로 얻는다. 진동자 하나에서 $\gamma\_1$ 은 준위원이고 $\lambda=p\thinspace dq$ 의 적분이 넓이 $2\pi E$ 이므로 $I=E$ 다.

## 올의 Lagrangian 성질

$M\_c$ 는 [Lagrangian 부분다양체](lagrangian-submanifolds.md)다. 곧 $\dim M\_c=n$ 이고 $\omega\vert\_{M\_c}=0$ 이다.

접공간이 $X\_{F\_i}$ 들로 생성되고 $\omega(X\_{F\_i},X\_{F\_j})=\lbrace F\_i,F\_j\rbrace=0$ 이므로 $\omega$ 가 접공간에서 소멸한다. 차원은 $F$ 가 정칙이므로 $2n-n=n$ 이다.

## 준주기 운동

$\dot\theta=\nu(I)$ 의 해는 $\theta(t)=\theta\_0+\nu t$ 다. 진동수 $\nu\_1,\dots,\nu\_n$ 이 $k\cdot\nu=0$ 을 만족하는 정수벡터 $k\ne0$ 을 갖지 않으면 궤도가 원환면에서 조밀하고 [등분포](equidistribution.md)한다. 선형독립인 정수관계가 $r$ 개 있으면 궤도의 닫힘이 $n-r$ 차원 원환면이고, $r=n-1$ 이면 궤도가 닫힌 곡선이다.

## 자유도 1

$2$ 차원 심플렉틱 다양체 위의 Hamilton 계는 $dH$ 가 조밀한 열린집합에서 $0$ 이 아니면 적분가능하다.

$n=1$ 이고 $F\_1=H$ 가 $dH\ne0$ 인 곳에서 독립성을 만족하며 대합성은 $\lbrace H,H\rbrace=0$ 으로 자동이다. 직관 절의 적분 공식이 이 경우의 작용-각 좌표를 계산한 것이고, 작용 변수는 준위곡선이 둘러싼 넓이를 $2\pi$ 로 나눈 값이다.

# 활용

- 작용-각 좌표에서 $H$ 가 $I$ 만의 함수이므로 $n$ 개의 각이 각자 등속으로 돌고, 초기조건을 넣는 것으로 해가 끝난다.
- $2n$ 차원 심플렉틱 다양체에 $\mathbb T^n$ 이 효과적으로 Hamilton 작용하면 [모멘트 사상](moment-map.md)의 $n$ 개 성분이 적분가능계를 이룬다. 대합성은 $\mathbb T^n$ 이 가환이라는 조건에 대응하고, 모멘트 사상의 상이 [볼록 다면체](convex-polytopes.md)라는 Atiyah–Guillemin–Sternberg 정리(Atiyah–Guillemin–Sternberg convexity theorem)가 이 경우에 적용된다.
- [측지선](geodesics.md)의 흐름이 적분가능한 계량이 있다. 회전면과 삼축 타원체의 측지선 흐름에서는 에너지 말고 보존량이 하나 더 있고, 그 올 위에서 측지선이 준주기 운동을 한다.
- 강체의 자유회전은 위상공간 $T^\ast\mathrm{SO}(3)$ 위의 적분가능계다. 에너지, 각운동량의 크기, 공간에 고정한 한 축 방향의 각운동량 성분 셋이 서로 Poisson 괄호로 소멸하고, 올은 3차원 원환면이다.
- 적분가능계에 작은 교란을 준 계에서 [Kolmogorov–Arnold–Moser 정리](kam-theorem.md)에 따르면 진동수의 정수관계가 약한 원환면들이 살아남는다.[^1]

[^1]: V. I. Arnold, *Mathematical Methods of Classical Mechanics*, 2판, Springer Graduate Texts in Mathematics 60 (1989), 10 장과 부록 8. Arnold–Liouville 정리의 증명, 작용-각 좌표의 구성, 교란에서 원환면이 살아남는 조건이 여기 있다.

# 연관 문서

## 선수지식

- [Hamilton 역학](hamiltonian-mechanics.md)

## 더 알아보기

- [Lax 쌍](lax-pairs.md)
- [Birkhoff 정규형](birkhoff-normal-form.md)
- [Kolmogorov–Arnold–Moser 정리](kam-theorem.md)
- [Hitchin 올뭉치](hitchin-fibration.md)

#differential_geometry #analysis #topology
