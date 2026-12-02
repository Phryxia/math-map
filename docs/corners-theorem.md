# Ajtai–Szemerédi 모서리 정리

# 개요

**Ajtai–Szemerédi 모서리 정리(Ajtai–Szemerédi corners theorem)** 는 격자점을 일정한 비율 이상 고르면 두 변이 좌표축과 평행한 직각이등변삼각형의 세 꼭짓점이 반드시 들어 있다는 정리다. $N\times N$ 격자에서 점의 10% 를 골랐을 때, 세 점 $(x,y)$, $(x+d,y)$, $(x,y+d)$ 를 모두 고르는 것을 피할 수 있는지가 물음이다. 이 정리는 $N$ 이 충분히 크면 피할 수 없다고 답하고, 정수에 관한 [등차수열의 Roth 정리](roth-theorem-arithmetic-progressions.md)를 평면으로 넓힌다.

# 직관

정수에서는 등차수열의 Roth 정리가 일정한 비율 이상의 수를 고르면 $a$, $a+d$, $a+2d$ 꼴의 세 수가 들어 있다고 말한다. 평면에서 같은 물음을 하려면 세 점의 모양을 정해야 한다. 점 $(x,y)$ 와, 거기서 오른쪽으로 $d$ 만큼 간 점, 위로 $d$ 만큼 간 점의 세 점을 모서리라 부른다.

모서리가 없는 집합을 만들어 본다. $0$ 부터 $8$ 까지에서 세 항짜리 등차수열이 없는 집합 $S=\lbrace 0,1,3,4\rbrace$ 를 잡고, $4\times 4$ 격자 $\lbrace 0,1,2,3\rbrace^2$ 에서 $x+2y\in S$ 인 점을 고른다. 다음 여섯 점이 나온다.

$$
(0,0),\ (1,0),\ (3,0),\ (1,1),\ (2,1),\ (0,2)
$$

모서리 $(x,y)$, $(x+d,y)$, $(x,y+d)$ 의 세 점에서 $x+2y$ 를 계산하면 $a$, $a+d$, $a+2d$ 다. 세 점이 모두 골라졌다면 $S$ 에 등차수열이 있어야 하므로, 이 여섯 점에는 모서리가 없다.

이 계산은 반대 방향으로도 쓰인다. 등차수열 없는 정수 집합에서 이렇게 만든 격자점 집합은 모서리가 없고, 정수 집합이 크면 격자점 집합도 크다. 그래서 큰 격자점 집합에 모서리가 반드시 있다는 정리는 등차수열의 Roth 정리를 함의한다.

# 정의

정수 $x,y$ 와 $0$ 이 아닌 정수 $d$ 에 대해 세 점 $(x,y)$, $(x+d,y)$, $(x,y+d)$ 를 **모서리(corner)** 라 한다. 집합 $A\subseteq\lbrace 1,\dots,N\rbrace^2$ 가 모서리를 포함하지 않으면 **모서리 없는 집합(corner-free set)** 이라 한다. 직관 절의 여섯 점은 모서리 없는 집합이다.

# 성질

## Ajtai–Szemerédi 정리

임의의 $\delta\gt 0$ 에 대해 $N\_0(\delta)$ 가 있어서, $N\ge N_0$ 이고 $A\subseteq\lbrace 1,\dots,N\rbrace^2$ 가 $\lvert A\rvert\ge\delta N^2$ 이면 $A$ 는 모서리를 포함한다[^1]. 모서리 없는 집합의 최대 크기는 $o(N^2)$ 이다.

증명의 요지. Solymosi 의 증명은 [Ruzsa–Szemerédi 문제](ruzsa-szemeredi-problem.md)의 상한을 쓴다[^2]. 가로줄 $y=b$, 세로줄 $x=a$, 대각선 $x+y=s$ 를 정점으로 두고, $A$ 의 점마다 그 점을 지나는 세 직선을 서로 이어 삼각형 하나를 만든다. 정점은 $4N$ 개 미만이고 간선은 $3\lvert A\rvert$ 개다.

이 그래프에서 가로줄 $b$, 세로줄 $a$, 대각선 $s$ 가 삼각형을 이루면 $(a,b)$, $(s-b,b)$, $(a,s-a)$ 가 $A$ 에 있다. $d=s-a-b$ 로 두면 세 점은 $(a,b)$, $(a+d,b)$, $(a,b+d)$ 다. $A$ 에 모서리가 없으면 $d=0$ 뿐이므로 모든 삼각형이 한 점에서 만든 삼각형이고, 간선마다 삼각형이 하나다. Ruzsa–Szemerédi 문제의 상한으로 $3\lvert A\rvert=o(N^2)$ 이다.

## Roth 정리의 유도

Ajtai–Szemerédi 정리는 등차수열의 Roth 정리를 함의한다.

증명의 요지. $A\subseteq\lbrace 1,\dots,N\rbrace$ 에 길이 $3$ 의 등차수열이 없다고 하자. $B=\lbrace (x,y)\in\lbrace 1,\dots,N\rbrace^2: x+2y\in A+N\rbrace$ 로 두면 $B$ 의 모서리는 직관 절의 계산으로 $A+N$ 의 등차수열을 주므로 $B$ 는 모서리 없는 집합이다. $A$ 의 원소마다 $x+2y$ 가 그 값이 되는 점이 $N/3$ 개 이상 있으므로 $\lvert B\rvert\ge N\lvert A\rvert/3$ 이고, $\lvert B\rvert=o(N^2)$ 에서 $\lvert A\rvert=o(N)$ 이 나온다.

## 크기의 범위

모서리 없는 집합의 최대 크기는 Behrend 집합을 직관 절처럼 올린 구성으로 $N^2\exp(-c\sqrt{\log N})$ 이상이다. 상한으로는 Shkredov 가 $N^2/(\log\log N)^c$ 를 증명했다[^3].

# 활용

- [이마 위의 수 모형](number-on-forehead.md). 세 사람의 정확히 N 문제의 비용은 격자를 모서리 없이 색칠하는 데 필요한 색의 수의 로그로 정해지고, Ajtai–Szemerédi 정리에서 그 비용이 $N$ 과 함께 무한히 커진다는 것이 나온다.
- [Szemerédi 정리](szemeredi-theorem.md)의 다차원 판본. 모서리는 $\mathbb Z^2$ 에서 점 세 개로 된 가장 단순한 모양이고, Furstenberg 와 Katznelson 은 $\mathbb Z^k$ 의 임의의 유한 모양으로 넓혔다.
- 초그래프 제거 보조정리. 모서리에서 삼각형으로 가는 위의 대응을 $k$ 차원 모양과 $k$ 균등 초그래프로 넓히면 [다차원 Szemerédi 정리](multidimensional-szemeredi-theorem.md)가 증명된다.

[^1]: M. Ajtai, E. Szemerédi, "Sets of lattice points that form no squares", *Studia Scientiarum Mathematicarum Hungarica* 9 (1974), 9–11.
[^2]: J. Solymosi, "Note on a generalization of Roth's theorem", in *Discrete and Computational Geometry*, Algorithms and Combinatorics 25, Springer (2003), 825–827.
[^3]: I. D. Shkredov, "On a generalization of Szemerédi's theorem", *Proceedings of the London Mathematical Society* 93 (2006), 723–760.

# 연관 문서

## 선수지식

- [Ruzsa–Szemerédi 문제](ruzsa-szemeredi-problem.md)

## 더 알아보기

- [다차원 Szemerédi 정리](multidimensional-szemeredi-theorem.md)

#combinatorics #number_theory #graph_theory
