# 곡면의 지리

# 개요

**곡면의 지리(geography of surfaces)** 는 극소 일반형 곡면이 가질 수 있는 정수 불변량의 쌍 $(\chi,K^2)$ 가 평면의 어디에 놓이는지 묻는 문제다. $\chi=1$ 인 곡면만 보아도 $K^2=1$ 인 곡면과 $K^2=8$ 인 곡면은 만들 수 있지만, $K^2=10$ 인 곡면이 없다는 것은 예를 더 찾아서는 알 수 없다.

두 수를 평면의 점으로 놓으면 모든 곡면의 점이 Noether 부등식(Noether inequality)과 [Miyaoka–Yau 부등식](miyaoka-yau-inequality.md)이 정하는 두 직선 사이에 들어가고, 그래서 $\chi=1$ 인 곡면은 $1\le K^2\le 9$ 다.

# 직관

[Noether 공식](noether-formula.md) 문서의 두 수를 쓴다. $\chi=\chi(\mathcal O_X)=1-q+p_g$ 는 정칙 형식의 개수로 정한 수이고, $K^2$ 는 표준다발의 자기교차수다. $\mathbb{CP}^3$ 안의 매끄러운 $5$ 차 곡면은 $\chi=5$, $K^2=5$ 이고, 종수 $2$ 인 두 곡선의 곱은 $\chi=1$, $K^2=8$ 이다.

$5$ 차 곡면 가운데 다음 곡면을 본다.

$$
x^5+y^5+z^5+w^5=0
$$

이 곡면에는 $1$ 의 원시 $5$ 제곱근 $\zeta$ 로 정한 $(x,y,z,w)\mapsto(x,\zeta y,\zeta^2z,\zeta^3w)$ 가 고정점 없이 작용한다. 몫 곡면은 원래 곡면에 다섯 겹으로 덮이므로 $\chi$ 와 $K^2$ 가 모두 $5$ 로 나뉘어 $\chi=1$, $K^2=1$ 이다. 이 몫을 Godeaux 곡면(Godeaux surface)이라 한다.

Miyaoka–Yau 부등식 $c_1^2\le 3c_2$ 에 $c_1^2=K^2$ 와 Noether 공식의 $c_2=12\chi-K^2$ 를 넣으면 $4K^2\le 36\chi$, 곧 $K^2\le 9\chi$ 가 나온다. 그래서 $\chi=1$ 인 곡면은 $K^2\le 9$ 이고, $K^2=10$ 인 곡면은 없다.

아래 그림은 가로축에 $\chi$, 세로축에 $K^2$ 를 두고 세 곡면을 점으로 찍은 것이다. G 는 Godeaux 곡면, C×C 는 종수 $2$ 곡선의 곱, Q 는 $5$ 차 곡면이고, 색칠한 영역이 성질 절의 두 부등식 사이다.

![가로축 χ, 세로축 K² 의 평면에 직선 K² = 9χ, 점선 K² = 8χ, 직선 K² = 2χ − 6 과 점 G(1,1), C×C(1,8), Q(5,5)를 찍은 그림](figures/geography-of-surfaces-plane.svg)

# 정의

## 극소 일반형 곡면

콤팩트 복소곡면 $X$ 안에 자기교차수가 $-1$ 인 매끄러운 유리곡선이 없으면 $X$ 를 **극소 곡면(minimal surface)** 이라 한다. 그런 곡선은 [부풀림](blow-ups.md)으로 생기는 곡선이고, 접어 없애면 $\chi$ 는 그대로이고 $K^2$ 가 $1$ 늘어난다.

[Kodaira 차원](kodaira-dimension.md)이 $2$ 인 곡면을 일반형 곡면이라 한다. 일반형 곡면은 $-1$ 곡선을 차례로 접어 하나로 정해지는 극소 곡면에 이른다. 직관 절의 세 곡면은 모두 극소 일반형 곡면이다.

## 지리와 기울기

극소 일반형 곡면 $X$ 에 정수 쌍 $(\chi(\mathcal O_X),K_X^2)$ 를 대응시킨다. 이 쌍들이 이루는 $\mathbb Z^2$ 의 부분집합을 정하는 문제가 **곡면의 지리** 다. Noether 공식으로 Euler 표수는 $e=12\chi-K^2$ 이므로 이 쌍이 두 Chern 수를 모두 정한다.

비 $K^2/\chi$ 를 곡면의 **기울기(slope)** 라 한다. 직관 절에서 Godeaux 곡면과 $5$ 차 곡면의 기울기는 $1$ 이고, 종수 $2$ 곡선의 곱의 기울기는 $8$ 이다.

# 성질

## 양수성

극소 일반형 곡면은 $K^2\ge 1$ 과 $\chi\ge 1$ 을 만족한다[^1].

증명은 소멸 정리에서 시작한다. $m\ge 2$ 이면 [Kodaira 소멸 정리](kodaira-vanishing-theorem.md)를 넓힌 Kawamata–Viehweg 소멸 정리(Kawamata–Viehweg vanishing theorem)로 $mK$ 의 $1$ 차, $2$ 차 코호몰로지가 $0$ 이다. 곡면의 [Riemann–Roch 정리](riemann-roch.md)로 $h^0(mK)=\chi+m(m-1)K^2/2$ 이고, 일반형이면 이 값이 $m^2$ 의 크기로 자라므로 $K^2\gt 0$ 이다. 그러면 Miyaoka–Yau 부등식으로 $e\ge K^2/3\gt 0$ 이고, Noether 공식으로 $\chi=(K^2+e)/12\gt 0$ 이다.

## Noether 부등식

극소 일반형 곡면은 $K^2\ge 2p_g-4$ 를 만족한다. 이를 **Noether 부등식** 이라 한다[^1]. $p_g=\chi-1+q\ge\chi-1$ 이므로 다음 부등식이 따라 나온다.

$$
K^2\ge 2\chi-6
$$

증명은 $p_g$ 의 크기로 경우를 나눈다. $p_g\le 2$ 이면 우변이 $0$ 이하라 양수성에서 나온다. $p_g\ge 3$ 이면 정칙 $2$ 형식들의 비로 표준 사상 $\varphi_K:X\dashrightarrow\mathbb{CP}^{p_g-1}$ 을 만든다. 상이 곡면이면 그 상은 초평면에 들지 않으므로 차수가 $p_g-2$ 이상이고, $K^2$ 는 사상의 차수와 상의 차수의 곱 이상이다.

사상의 차수가 $2$ 이상이면 $K^2\ge 2(p_g-2)$ 이다. 사상이 쌍유리이면 Castelnuovo 의 부등식으로 $K^2\ge 3p_g-7$ 이고, $p_g\ge 3$ 에서 이 값은 $2p_g-4$ 이상이다. 상이 곡선인 경우에도 같은 부등식이 성립한다[^1].

등호 $K^2=2p_g-4$ 를 만족하는 곡면은 표준 사상이 유리곡면 위의 이중 덮개이고, Horikawa 가 이 곡면들을 분류했다[^2]. 이 곡면들을 [Horikawa 곡면](horikawa-surfaces.md)이라 한다.

## Bogomolov–Miyaoka–Yau 부등식

극소 일반형 곡면은 다음 부등식을 만족한다. 이를 **Bogomolov–Miyaoka–Yau 부등식(Bogomolov–Miyaoka–Yau inequality)** 이라 한다.

$$
K^2\le 9\chi
$$

직관 절의 계산대로 Miyaoka–Yau 부등식에 Noether 공식을 넣은 것이다. 등호인 곡면은 Miyaoka–Yau 부등식의 등호 조건으로 공의 몫이다. $\chi=1$, $K^2=9$ 인 곡면을 가짜 사영평면(fake projective plane)이라 한다.

## 부호수와 기울기 8

[Hirzebruch 부호수 정리](hirzebruch-signature-theorem.md)의 $\tau=(K^2-2e)/3$ 에 $e=12\chi-K^2$ 를 넣으면 다음 등식이 나온다.

$$
\tau=K^2-8\chi
$$

기울기가 $8$ 보다 크면 부호수가 양수이고, $8$ 보다 작으면 음수다. 종수 $2$ 곡선의 곱은 $\tau=8-8=0$ 이고, $5$ 차 곡면은 $\tau=5-40=-35$ 다.

## 점의 실현

Persson 은 $2\chi-6\le K^2\le 8\chi$ 를 만족하는 정수 쌍의 대부분에 그 쌍을 갖는 극소 일반형 곡면을 만들었다[^3]. 기울기 $8$ 과 $9$ 사이에서는 Roulleau 와 Urzúa 가 단일연결 극소 일반형 곡면의 기울기 $K^2/\chi$ 들이 구간 $\lbrack 8,9\rbrack$ 에서 조밀함을 보였다[^4].

# 활용

- 위상 분류. 단일연결 극소 일반형 곡면은 $q=0$ 이므로 [교차형식](intersection-form.md)의 양의 고윳값 수가 $2\chi-1$, 음의 고윳값 수가 $10\chi-K^2-1$ 이다. 공의 몫은 단일연결이 아니므로 $K^2\lt 9\chi$ 이고 두 수가 모두 $1$ 이상이다. 부정부호 교차형식은 계수, 부호수, 홀짝으로 정해지므로, [Freedman 정리](freedman-theorem.md)로 이런 곡면의 위상동형류는 $(\chi,K^2)$ 와 교차형식의 홀짝으로 정해진다.
- 가짜 사영평면. Bogomolov–Miyaoka–Yau 부등식의 등호이면서 $\chi=1$ 인 점의 곡면이다. Miyaoka–Yau 부등식 문서의 활용 절이 Mumford 의 첫 예와 Prasad–Yeung 의 분류를 다룬다.
- 곡면의 존재 문제. 정해진 $(\chi,K^2)$ 의 곡면을 찾을 때 Noether 부등식과 Bogomolov–Miyaoka–Yau 부등식 밖의 점은 처음부터 제외한다. Godeaux 곡면처럼 $p_g=q=0$ 인 일반형 곡면은 $\chi=1$ 이므로 $1\le K^2\le 9$ 이고, $K^2$ 의 값마다 따로 분류한다.

[^1]: W. Barth, K. Hulek, C. Peters and A. Van de Ven, *Compact Complex Surfaces*, 2nd ed., Springer, 2004, Chapter VII.

[^2]: Eiji Horikawa, "Algebraic surfaces of general type with small c₁², I", *Annals of Mathematics* 104 (1976), 357–387.

[^3]: Ulf Persson, "Chern invariants of surfaces of general type", *Compositio Mathematica* 43 (1981), 3–58.

[^4]: Xavier Roulleau and Giancarlo Urzúa, "Chern slopes of simply connected complex surfaces of general type are dense in [2,3]", *Annals of Mathematics* 182 (2015), 287–306.

# 연관 문서

## 선수지식

- [Noether 공식](noether-formula.md)
- [Kodaira 차원](kodaira-dimension.md)
- [Miyaoka–Yau 부등식](miyaoka-yau-inequality.md)

## 더 알아보기

- [Horikawa 곡면](horikawa-surfaces.md)

#complex_analysis #algebra #topology #differential_geometry
