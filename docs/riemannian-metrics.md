# Riemann 계량

# 개요

**Riemann 계량(Riemannian metric)** 은 [다양체](manifolds.md)의 각 점에서 짧은 이동의 길이를 재는 규칙을 점에 따라 매끄럽게 바뀌도록 정한 것이다. 지구를 위도 $\theta$ 와 경도 $\varphi$ 의 직사각형 지도로 펴면, 경도로 $1^\circ$ 움직인 거리는 적도에서 가장 길고 극에 가까울수록 짧아져 지도 위의 길이로는 실제 거리를 알 수 없다. 이 차이를 점마다 적은 식 $ds^2=d\theta^2+\cos^2\theta\thinspace d\varphi^2$ 이 단위 구면의 계량이다. 계량이 주어지면 [곡선의 길이](arc-length.md)는 이 식을 곡선을 따라 적분해 구하고, 거리, 부피, 최단 경로, 휘어진 정도가 모두 계량에서 계산된다.

# 직관

개요의 지도에서 위도 $\theta_0$ 인 위선을 따라 경도를 $0$ 에서 $2\pi$ 까지 움직이면 $d\theta=0$ 이므로 $ds=\cos\theta_0\thinspace d\varphi$ 이고, 위선의 길이는 $\int_0^{2\pi}\cos\theta_0\thinspace d\varphi=2\pi\cos\theta_0$ 이다. 지도 위에서는 모든 위선이 같은 길이의 가로선이지만, 식을 적분하면 적도에서 $2\pi$, 극에서 $0$ 이 나온다.

같은 좌표 위에 다른 식을 주면 다른 기하가 된다. 위쪽 반평면 $y\gt 0$ 에 $ds^2=(dx^2+dy^2)/y^2$ 을 주면, $y$ 축 위의 선분 $1\le y\le 2$ 의 길이는 $\int_1^2dy/y=\log 2$ 이고 $2\le y\le 4$ 의 길이도 $\log 2$ 다. 좌표로는 두 배 긴 선분이 같은 길이를 갖는다.

길이가 정해지면 두 점을 잇는 가장 짧은 곡선을 물을 수 있다. 구 위에서는 대원이 그 곡선이고, 비행기가 서울에서 뉴욕까지 지도상 직선이 아니라 북극 쪽으로 휘어 가는 길이 그것이다. 평행하게 출발한 두 최단 곡선이 서로 가까워지면 양의 곡률, 멀어지면 음의 곡률이 있다.

# 정의

## Riemann 계량

매끄러운 다양체 $M$ 위의 **Riemann 계량** 은 각 점 $p$ 의 접공간 $T_pM$ 위의 [내적](inner-product-spaces.md), 곧 대칭 양정부호 쌍선형형식을 점에 대해 매끄럽게 변하도록 모은 것이다. 국소 좌표계에서는 대칭이고 양정부호인 성분 행렬 $(g_{ij})$ 로 다음 식처럼 적힌다.

$$
g_p(u,v)=\sum g_{ij}(p)\thinspace u^iv^j
$$

합은 모든 첨자 $i$, $j$ 에 걸친다. 같은 성분을 미분 형식 표기로 쓴 것이 익숙한 다음 선소(line element)다.

$$
ds^2=\sum g_{ij}\thinspace dx^idx^j
$$

쌍 $(M, g)$ 를 **Riemann 다양체(Riemannian manifold)** 라 한다. 개요의 지도 좌표 $(\theta,\varphi)$ 에서 단위 구면의 계량은 $g_{\theta\theta}=1$, $g_{\varphi\varphi}=\cos^2\theta$, $g_{\theta\varphi}=0$ 이다.

## 길이와 거리

구간 $\lbrack a,b\rbrack$ 위의 조각별 매끄러운 곡선 $\gamma$ 의 길이와 에너지를 다음 두 식으로 정의한다.

$$
\begin{gathered}
L(\gamma)=\int_a^b\sqrt{g_{\gamma(t)}(\dot\gamma(t),\dot\gamma(t))}\thinspace dt\cr
E(\gamma)=\frac{1}{2}\int_a^b g_{\gamma(t)}(\dot\gamma(t),\dot\gamma(t))\thinspace dt
\end{gathered}
$$

직관 절의 위선 $\gamma(t)=(\theta_0,t)$, $0\le t\le 2\pi$ 는 $g(\dot\gamma,\dot\gamma)=\cos^2\theta_0$ 이므로 $L=2\pi\cos\theta_0$, $E=\pi\cos^2\theta_0$ 이다.

연결된 $M$ 에서 두 점 사이의 거리는 두 점을 잇는 곡선들의 길이의 하한인 다음 값이다.

$$
d(p,q)=\inf\lbrace L(\gamma):\gamma(a)=p,\ \gamma(b)=q\rbrace
$$

정의에 [연결성](connectedness.md)이 필요하다. 연결이 아니면 다른 성분의 점 사이 거리가 무한대가 된다. 직관 절의 쌍곡 반평면에서 $(0,1)$ 과 $(0,2)$ 사이의 거리는 $\log 2$ 다.

## Euclid 공간, 구, 쌍곡 반평면

- Euclid 공간. 성분이 항등행렬인 계량이다. 측지선은 직선이고 곡률은 $0$ 이다.
- 단위 구. 극각 $\theta$ 와 경도 $\varphi$ 의 [구면좌표](spherical-coordinates.md)에서 계량은 $ds^2=d\theta^2+\sin^2\theta\thinspace d\varphi^2$ 이다. 개요의 위도와 달리 $\theta$ 를 북극에서 재므로 $\cos$ 대신 $\sin$ 이 나온다. 곡률은 어디서나 $1$ 이다.
- 쌍곡 반평면. 위쪽 반평면에 계량 $ds^2=(dx^2+dy^2)/y^2$ 을 준다. 곡률은 어디서나 $-1$ 이며, 측지선은 실축에 수직인 반직선과 실축에 중심을 둔 반원이다.
- 매장된 곡면. 3 차원 공간의 곡면은 주위 공간의 내적을 접평면에 제한해 계량(제1기본형식, first fundamental form)을 얻는다. 회전면, [원환면](torus.md) 등을 이 방식으로 다룬다.

## Levi-Civita 접속과 Christoffel 기호

[벡터장](vector-fields.md)을 벡터장 방향으로 미분하는 규칙을 접속(connection)이라 한다. 아래 두 조건을 만족하는 접속을 **Levi-Civita 접속(Levi-Civita connection)** 이라 한다.

- 계량 호환. 내적의 미분이 Leibniz 규칙을 따른다. 곧 평행이동이 내적을 보존한다.
- 비틀림 없음. 두 벡터장의 공변미분 차이 $\nabla_XY-\nabla_YX$ 가 Lie 괄호 $\lbrack X,Y\rbrack$ 와 같다.

이 접속을 좌표로 적은 성분을 **Christoffel 기호(Christoffel symbols)** 라 하고, 계량으로 적으면 다음 식이다.

$$
\Gamma_{ij}^k=\frac{1}{2}\sum g^{kl}\left(\partial_ig_{jl}+\partial_jg_{il}-\partial_lg_{ij}\right)
$$

합은 $l$ 에 걸치고, $g^{kl}$ 은 계량 [행렬](matrices.md)의 역행렬 성분이다. 평면의 [극좌표](polar-coordinates.md) $ds^2=dr^2+r^2d\theta^2$ 에서는 $\Gamma_{\theta\theta}^r=-r$, $\Gamma_{r\theta}^\theta=\Gamma_{\theta r}^\theta=1/r$ 이고 나머지는 $0$ 이다. 같은 평면을 직교좌표로 쓰면 모두 $0$ 이다.

## 측지선

**[측지선](geodesics.md)(geodesic)** 은 속도장의 공변미분이 $0$ 인 곡선이다. 좌표에서는 다음 2 계 연립 비선형 [상미분방정식](ordinary-differential-equations.md)이다.

$$
\ddot x^k+\sum\Gamma_{ij}^k\thinspace\dot x^i\dot x^j=0
$$

합은 $i$, $j$ 에 걸친다. 평면의 직교좌표에서는 방정식이 $\ddot x^k=0$ 이므로 측지선은 등속 직선이다. 점 $p$ 와 접벡터 $v$ 에 대해, $p$ 에서 속도 $v$ 로 출발한 측지선을 시간 $1$ 만큼 따라간 점을 대응시키는 사상을 **지수 사상(exponential map)** $\exp_p$ 라 한다. 평면에서는 $\exp_p(v)=p+v$ 다.

# 성질

## 계량의 존재

제2가산인 매끄러운 다양체는 [단위분할](partitions-of-unity.md)로 국소 계량을 이어 항상 Riemann 계량을 가진다.

## 길이와 에너지 범함수

길이는 매개화에 무관하고 에너지는 그렇지 않다. [Cauchy–Schwarz 부등식](cauchy-schwarz.md)에서 다음 부등식이 나오며, 등호는 속력이 일정할 때 성립한다.

$$
L(\gamma)^2\le 2(b-a)E(\gamma)
$$

이 부등식으로 길이의 임계점을 찾는 문제를 에너지의 임계점 문제로 바꿀 수 있다. 거리 $d$ 는 [거리 공간](metric-spaces.md)의 공리를 만족하고, $d$ 가 정하는 위상은 원래 다양체의 위상과 일치한다.

## Riemann 기하의 기본 정리

각 Riemann 다양체에는 Levi-Civita 접속이 유일하게 존재한다(Riemann 기하의 기본 정리, fundamental theorem of Riemannian geometry). Christoffel 기호는 텐서가 아니다. 좌표변환에서 추가 항이 생기며, 임의의 한 점에서는 정규 좌표(normal coordinates)를 잡아 모두 $0$ 으로 만들 수 있다. 그래서 곡률은 기호 자체가 아니라 그 미분의 조합으로 정의된다.

## 측지선의 존재와 속력

Christoffel 기호가 매끄러우므로 Picard–Lindelöf 정리(Picard–Lindelöf theorem)로 초기 위치와 초기 속도가 주어지면 측지선이 국소적으로 유일하게 존재한다. 원점 근방에서 지수 사상은 미분동형이며, 그 상을 정규 근방(normal neighborhood)이라 한다. 계량 호환성에서 속도의 내적의 미분이 $0$ 이므로 측지선은 저절로 속력이 일정하다.

## 변분적 특징

곡선이 에너지 범함수의 임계점일 필요충분조건은 측지선이라는 것이다. 길이 범함수의 임계점은 측지선을 재매개화한 곡선이다.

증명은 곡선족 변분의 첫 변분 공식을 계산하는 것이다. 계산하면 경계항과 함께 측지선 방정식의 좌변이 적분 안에 나타나고, 모든 변분에 대해 임계이려면 그 항이 항등적으로 $0$ 이어야 한다. 길이 대신 에너지를 쓰면 제곱근이 사라져 계산이 단순해지고, 위의 Cauchy–Schwarz 부등식이 두 문제의 해를 잇는다.

## 국소 최단성

임의의 점 $p$ 에는 근방 $U$ 가 있어, $U$ 안의 임의의 두 점은 $U$ 안에 놓인 유일한 측지선으로 이어지며 그 측지선이 두 점 사이의 최단 곡선이다.

증명은 Gauss 보조정리(Gauss lemma)에서 시작한다. 이 보조정리에 따르면 지수 사상이 만드는 측지 구면(반지름이 일정한 점들의 집합)은 방사 측지선과 직교한다. 따라서 임의의 경쟁 곡선을 방사 방향 성분과 그에 수직한 성분으로 나누면 길이는 방사 성분의 길이 이상이고, 등호는 곡선이 방사 측지선일 때만 성립한다.

전역적으로는 최단이 아닐 수 있다. 구 위에서 대원을 따라 반 바퀴를 넘어 계속 가면 여전히 측지선이지만 최단은 아니다. 최단성이 깨지기 시작하는 점이 켤레점(conjugate point) 또는 절단점(cut point)이며, 구에서는 대척점이 그 점이다.

## 곡률의 내재적 정의

Levi-Civita 접속의 [곡률](curvature.md) 텐서는 공변미분이 교환하지 않는 정도로 정의된다.

$$
R(X,Y)Z=\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ-\nabla_{\lbrack X,Y\rbrack}Z
$$

곡률이 $0$ 이라는 것은 평행이동이 경로에 무관하다는 뜻이다. 곡률이 $0$ 일 필요충분조건은 국소적으로 Euclid 공간과 등거리라는 것이다. 2 차원 평면 방향에 대한 단면곡률을 뽑아내면 곡면의 경우 그것이 Gauss 곡률이다.

Gauss 의 Theorema Egregium 에 따르면 3 차원 공간에 매장된 곡면의 Gauss 곡률은 제1기본형식(곧 유도 계량)만으로 결정된다. Riemann 기하에서는 곡률 텐서가 계량에서만 만들어지는 양이므로, 이 정리는 등거리 사상이 곡률을 보존한다는 진술이 된다. 이로부터 세 가지가 따라온다.

- 구의 어떤 조각도 평면과 등거리가 아니다. 곡률 $1$ 과 $0$ 이 다르기 때문이다. 지도 제작에서 면적, 각도, 거리를 동시에 보존할 수 없는 근본 이유다.
- 원기둥은 평면과 국소적으로 등거리다. 바깥에서 휘어 보이는 것과 내재적으로 휘는 것은 다르다.
- 곡률은 측지 삼각형의 내각 합으로 감지된다. 양의 곡률에서는 합이 180 도보다 크고, 음의 곡률에서는 작다.

## Hopf–Rinow 정리

연결된 Riemann 다양체 $(M, g)$ 에 대해 아래 네 조건은 서로 동치다.

- 거리공간 $(M, d)$ 가 [완비](completeness.md)다.
- 측지적으로 완비다. 곧 모든 측지선이 [실수](real-numbers.md) 전체로 연장된다.
- 어떤 한 점에서 지수 사상이 접공간 전체에서 정의된다.
- $M$ 의 닫힌 유계 부분집합이 모두 [콤팩트](compactness.md)다.

이 조건이 성립하면 임의의 두 점을 잇는 최단 측지선이 존재한다.

마지막 주장의 증명은 시작점 주위의 작은 측지 구면에서 시작한다. 그 구면 위에서 목표점까지의 거리를 최소화하는 점을 잡고, 그 방향의 측지선을 따라가며 남은 거리가 정확히 줄어드는 성질이 유지되는 구간이 열려 있으면서 닫혀 있음을 보인다. 연결성으로 그 구간이 전체가 되어 측지선이 목표점에 이른다.

완비성이 없으면 결론이 깨진다. 원점을 제거한 평면에서 원점을 사이에 두고 반대편에 있는 두 점은 최단 곡선을 갖지 못한다. 하한은 달성되지 않고 거리만 남는다.

따름정리로, 닫힌(콤팩트) 다양체는 항상 완비이며 임의의 두 점 사이에 최단 측지선이 있다.

## 곡면의 경우

곡면에서는 곡률 적분이 위상으로 결정된다. 경계가 매끄러운 곡면 $S$ 에서 다음 등식이 성립한다.

$$
\int_SK\thinspace dA+\int_{\partial S}k_g\thinspace ds=2\pi\chi(S)
$$

이 [Gauss–Bonnet 정리](gauss-bonnet.md)가 [Euler 지표](euler-characteristic.md)와 계량을 잇고, [곡면의 분류](classification-of-surfaces.md)에 기하적 해석을 준다. [균일화 정리](riemann-surfaces.md)에 따라 닫힌 곡면은 곡률이 $1$ 과 $0$ 과 $-1$ 중 하나로 일정한 계량을 가지며, 어느 것인지는 Euler 지표의 부호가 결정한다.

# 활용

## 구면 측지선의 수치 계산

측지선 방정식은 초깃값 문제이므로 표준 수치 적분으로 풀린다. 단위 구의 구면좌표에서 $0$ 이 아닌 Christoffel 기호는 둘뿐이며, 방정식은 다음 두 식이다.

$$
\begin{gathered}
\ddot\theta=\sin\theta\cos\theta\thinspace\dot\varphi^2\cr
\ddot\varphi=-2\cot\theta\thinspace\dot\theta\dot\varphi
\end{gathered}
$$

일반 다양체에서는 Christoffel 기호를 계량의 수치 미분으로 얻거나 [자동미분](automatic-differentiation.md)으로 계산한다. 두 점을 잇는 측지선을 구하는 문제(경계값 문제)는 [사격법](shooting-method.md)이나 에너지 범함수의 이산화 뒤 [경사하강법](gradient-descent.md) 계열로 푼다.

## 물리

일반 상대성 이론은 시공간을 준 Riemann 다양체(pseudo-Riemannian manifold)로 모형화한다. 계량이 양정부호가 아니라 부호수 $(-,+,+,+)$ 를 가진다는 점만 다르고, Levi-Civita 접속과 측지선 방정식의 형식은 그대로다. 중력장 속 자유낙하 궤적이 측지선이고, 조석력은 곡률 텐서가 들어가는 측지선 편차 방정식으로 기술된다. 빛의 휘어짐과 궤도의 세차는 곡률을 직접 관측한 것이다.

## 통계와 최적화

확률분포족에 [Fisher 정보](fisher-information.md) 행렬을 계량으로 주면 통계 모형이 Riemann 다양체가 된다([정보기하](information-geometry.md)). 이 계량으로 잰 거리는 분포 사이의 구별 가능성을 재며, [KL divergence](kl-divergence.md)(Kullback–Leibler divergence)의 2 차 근사가 Fisher 계량이다. 이 구조에서 경사하강을 계량에 맞게 고친 것이 자연경사법(natural gradient)이며, 매개화 방식에 덜 민감하다.

## 데이터와 계산 기하

고차원 데이터가 저차원 다양체 근처에 놓인다는 가정 아래, 표본 사이의 국소 거리로 [그래프](graphs.md)를 만들고 그래프 [최단경로](shortest-paths.md)로 측지 거리를 근사하는 방법이 있다. 이렇게 얻은 거리 행렬을 저차원 좌표로 옮기면 차원 축소가 된다. 여기서 [그래프 Laplacian](graph-laplacian.md)이 [Laplace–Beltrami 연산자](laplace-beltrami-operator.md)의 이산 근사로 나타나며, 그래프 스펙트럼과 다양체의 기하가 대응한다.

## 다른 기하 구조와 견주기

- 계량을 상수배로 바꾸면 거리는 비례해서 바뀌지만 측지선은 그대로다. 계량을 점마다 양의 함수로 곱하는 등각변환(conformal change)은 각도를 보존하고 곡률을 바꾼다. 쌍곡 반평면이 Euclid 계량의 등각변환인 것이 그 예다.
- 계량 없이 접속만 주면 측지선은 정의되지만 길이는 정의되지 않는다. 반대로 거리함수만 주어진 거리 공간에서도 측지선 개념을 일반화할 수 있고(길이 공간(length space), [Alexandrov 공간](alexandrov-spaces.md)), 곡률의 부호를 비교 삼각형으로 정의한다.

# 연관 문서

## 선수지식

- [다양체](manifolds.md)
- [곡률](curvature.md)

## 더 알아보기

### 곡률과 위상

- [측지선](geodesics.md)
- [Killing 벡터장](killing-vector-fields.md)
- [대칭공간](symmetric-spaces.md)
- [Gauss–Bonnet 정리](gauss-bonnet.md)
- [Ricci 흐름](ricci-flow.md)
- [양의 질량 정리](positive-mass-theorem.md)

### 해석과 스펙트럼

- [Laplace–Beltrami 연산자](laplace-beltrami-operator.md)
- [Hodge 이론](hodge-theory.md)
- [Selberg 대각합 공식](selberg-trace-formula.md)

### 쌍곡 기하와 모듈라이

- [쌍곡평면](hyperbolic-plane.md)
- [쌍곡 3 다양체](hyperbolic-3-manifolds.md)
- [Teichmüller 공간](teichmuller-space.md)

### 매장

- [Nash 매장 정리](nash-embedding-theorem.md)

### 다른 분야의 쓰임

- [정보기하](information-geometry.md)

#differential_geometry #optimization #statistics
