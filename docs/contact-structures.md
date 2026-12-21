# 접촉 구조

# 개요

**접촉 구조(contact structure)** 는 홀수 차원 공간의 점마다 지정한 초평면의 모음으로, 어느 곳에서도 그 초평면들에 접하는 곡면이 없을 만큼 비틀린 것이다. 자동차의 상태는 위치 $(x,y)$ 와 차가 향한 각 $\varphi$ 의 세 수이고, 차는 향한 방향으로 나아가거나 제자리에서 바퀴를 꺾을 수만 있어 상태가 움직일 수 있는 방향은 점마다 평면 하나다. 이 평면들에 접하는 곡면이 없으므로 차는 옆으로 직접 갈 수 없는데도 나아가기와 꺾기를 번갈아 해서 옆 칸에 평행주차할 수 있다. 접촉 구조는 이렇게 평면 방향으로만 움직이는 계를 1형식 하나와 그 외미분으로 다룬다.

# 직관

자동차의 상태 공간 $\mathbb R^2\times S^1$ 에서 차가 향한 방향으로 나아가는 벡터장과 바퀴를 꺾는 벡터장은 다음과 같다.

$$
X=\cos\varphi\thinspace\partial\_x+\sin\varphi\thinspace\partial\_y,\qquad Y=\partial\_\varphi
$$

점마다 $X$ 와 $Y$ 가 생성하는 평면이 상태가 움직일 수 있는 방향이다. 옆 방향 $\sin\varphi\thinspace\partial\_x-\cos\varphi\thinspace\partial\_y$ 는 이 평면에 들지 않는다.

조금 나아가고, 조금 꺾고, 조금 물러나고, 바퀴를 원래대로 꺾으면 차는 처음 상태 근처로 돌아오지만 정확히 돌아오지는 않는다. 그 차이의 주된 항이 Lie 괄호이고, 계산하면 다음이다.

$$
\lbrack X,Y\rbrack=\sin\varphi\thinspace\partial\_x-\cos\varphi\thinspace\partial\_y
$$

괄호가 정확히 옆 방향이다. 괄호가 평면 밖으로 나가므로 [Frobenius 적분가능성 정리](frobenius-integrability-theorem.md)에 따라 이 평면들에 접하는 곡면은 없고, 같은 계산이 평면 방향만으로 옆으로 움직이는 방법을 준다.

평면을 1형식의 핵으로 적으면 $\theta=\sin\varphi\thinspace dx-\cos\varphi\thinspace dy$ 이고 $\theta(X)=\theta(Y)=0$ 이다. 외미분을 계산하면 다음이 나온다.

$$
\theta\wedge d\theta=-dx\wedge dy\wedge d\varphi
$$

이 3형식이 어디서도 $0$ 이 아니라는 것이 곡면이 없다는 것을 형식으로 적은 조건이고, 이 조건을 만족하는 평면 모음을 접촉 구조라 한다.

# 정의

## 접촉 형식과 접촉 구조

$2n+1$ 차원 다양체 $M$ 위의 1형식 $\theta$ 가 모든 점에서 다음을 만족하면 $\theta$ 를 **접촉 형식(contact form)** 이라 한다.

$$
\theta\wedge(d\theta)^n\ne0
$$

$M$ 의 초평면 분포 $\xi$ 가 각 점 근방에서 어떤 접촉 형식의 핵이면 $\xi$ 를 **접촉 구조** 라 하고, $(M,\xi)$ 를 **접촉 다양체(contact manifold)** 라 한다. 직관 절의 $\theta$ 는 $n=1$ 인 접촉 형식이고 그 핵이 $\mathbb R^2\times S^1$ 위의 접촉 구조다.

## 표준 접촉 구조

$\mathbb R^{2n+1}$ 의 좌표 $(x\_1,\dots,x\_n,y\_1,\dots,y\_n,z)$ 에서 $\theta\_0=dz-\sum\_iy\_i\thinspace dx\_i$ 를 표준 접촉 형식이라 한다. $n=1$ 이면 $\theta\_0=dz-y\thinspace dx$ 이고 다음이 성립한다.

$$
d\theta\_0=dx\wedge dy,\qquad \theta\_0\wedge d\theta\_0=dz\wedge dx\wedge dy=dx\wedge dy\wedge dz
$$

핵은 점 $(x,y,z)$ 에서 $(1,0,y)$ 와 $(0,1,0)$ 이 생성하는 평면이고, $y$ 축을 따라 가면 평면이 $x$ 방향으로 점점 기운다.

## Reeb 벡터장

접촉 형식 $\theta$ 에 대해 $\theta(R)=1$ 이고 $\iota\_Rd\theta=0$ 인 벡터장 $R$ 이 유일하게 존재하고, 이것을 **Reeb 벡터장(Reeb vector field)** 이라 한다. 표준 형식 $\theta\_0$ 에서는 $\theta\_0(\partial\_z)=1$ 이고 $d\theta\_0=dx\wedge dy$ 에 $\partial\_z$ 를 넣으면 $0$ 이므로 Reeb 벡터장은 $\partial\_z$ 다.

# 성질

## 초평면 위의 심플렉틱 구조

$\theta\wedge(d\theta)^n\ne0$ 인 것은 각 점에서 $d\theta$ 를 $\xi\_p=\ker\theta\_p$ 로 제한한 것이 비퇴화인 것과 동치다. 곧 $\xi\_p$ 는 $d\theta$ 로 $2n$ 차원 심플렉틱 벡터 공간이 된다. 접촉 형식을 양의 함수 $f$ 로 바꿔 $f\theta$ 로 써도 $\xi$ 위에서 $d(f\theta)=f\thinspace d\theta$ 이므로 이 구조는 상수배를 빼고 $\xi$ 만으로 정해진다.

## Legendre 부분다양체

$\xi$ 의 적분다양체의 차원은 $n$ 이하다. 적분다양체 $N$ 위에서 $\theta=0$ 이므로 $d\theta=0$ 이고, $T\_qN$ 은 심플렉틱 벡터 공간 $\xi\_q$ 에서 형식이 소멸하는 부분공간이 되어 차원이 $n$ 이하다. 차원이 정확히 $n$ 인 적분다양체를 **Legendre 부분다양체(Legendrian submanifold)** 라 한다.

표준 형식 $dz-y\thinspace dx$ 에서 함수 $f$ 에 대해 곡선 $x\mapsto(x,f'(x),f(x))$ 를 잡으면 $dz-y\thinspace dx=f'(x)dx-f'(x)dx=0$ 이므로 Legendre 곡선이다. 곧 함수의 그래프에 각 점의 기울기를 붙여 올린 곡선이 Legendre 곡선이다.

## Darboux 정리

모든 접촉 형식은 각 점 근방의 적당한 좌표에서 표준 형식 $dz-\sum\_iy\_i\thinspace dx\_i$ 가 된다.[^1] [심플렉틱 다양체](symplectic-manifolds.md)의 Darboux 정리처럼 접촉 다양체에도 국소 불변량이 없고, 접촉 구조를 구별하는 것은 전역 성질뿐이다.

## 심플렉틱화

$(M,\theta)$ 가 접촉 다양체이면 $\mathbb R\times M$ 위의 2형식 $d(e^t\theta)$ 는 심플렉틱 형식이다. 이것을 $M$ 의 **심플렉틱화(symplectization)** 라 한다. 심플렉틱 공간 안의 초곡면에서도 접촉 형식이 나온다. $\mathbb R^{2n+2}$ 의 단위구면 $S^{2n+1}$ 위에서 1형식 $\frac12\sum\_i(x\_i\thinspace dy\_i-y\_i\thinspace dx\_i)$ 를 제한한 것은 접촉 형식이고, 그 Reeb 벡터장의 흐름은 Hopf 사상(Hopf map) $S^{2n+1}\to\mathbb{CP}^n$ 의 올인 원을 따라 돈다.

## Gray 안정성

닫힌 다양체 위에서 매개변수 $t\in\lbrack 0,1\rbrack$ 에 매끄럽게 의존하는 접촉 구조의 모임 $\xi\_t$ 가 있으면, $\xi\_t$ 를 $\xi\_0$ 으로 보내는 미분동형의 모임이 존재한다.[^1] 이것을 Gray 안정성 정리(Gray stability theorem)라 한다. 변형으로 이어지는 두 접촉 구조는 미분동형으로 서로 옮겨진다.

# 활용

- 1계 편미분방정식. 함수 $u(x)$ 와 그 기울기를 함께 적는 공간 $(x,p,u)$ 는 형식 $du-p\thinspace dx$ 로 표준 접촉 다양체이고, $F(x,u,u')=0$ 꼴 방정식의 해는 곡면 $F=0$ 안에 놓인 Legendre 곡선이다. [Hamilton–Jacobi 방정식](hamilton-jacobi-equation.md)을 푸는 특성곡선 방법은 접촉 구조를 보존하는 벡터장의 흐름으로 이 곡선을 이어 붙여 해를 만든다.
- 파면. 기하광학에서 빛의 파면을 각 점의 법선 방향과 함께 적으면 접촉 다양체 안의 Legendre 부분다양체가 되고, 파면에 생기는 뾰족점은 그 부분다양체를 평면으로 사영할 때 생긴다.
- 심플렉틱 다양체의 경계. $\mathbb R^{2n}$ 위 [Hamilton 역학](hamiltonian-mechanics.md)의 에너지 준위 곡면이 원점에 대해 별모양이면 접촉 형식을 가지며, 준위 곡면 위 Hamilton 흐름의 궤도는 매개변수를 빼면 Reeb 벡터장의 궤도와 같다.
- 비홀로노믹 계. 직관 절의 자동차처럼 속도에 제약이 걸린 계의 허용 방향이 접촉 구조이면, Lie 괄호로 빠진 방향이 채워지므로 연결된 상태 공간의 어느 점에서 어느 점으로든 허용 방향만 따라 움직일 수 있다.

[^1]: Hansjörg Geiges, *An Introduction to Contact Topology*, Cambridge University Press, 2008. Darboux 정리와 Gray 안정성 정리는 2 장에 있다.

# 연관 문서

## 선수지식

- [Frobenius 적분가능성 정리](frobenius-integrability-theorem.md)
- [심플렉틱 다양체](symplectic-manifolds.md)

## 더 알아보기

아직 연결한 문서가 없다.

#differential_geometry #topology #analysis
